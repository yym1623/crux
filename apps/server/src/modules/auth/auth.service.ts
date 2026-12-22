import { Injectable, UnauthorizedException, BadRequestException, ConflictException } from '@nestjs/common';
import { createHash, randomUUID, randomInt } from 'node:crypto';
import * as bcrypt from 'bcrypt';

// services
import { PrismaService } from '@/prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '@/mail/mail.service.js'

// social
import { KakaoProvider } from '@/modules/auth/providers/kakao.provider.js'
import { NaverProvider } from '@/modules/auth/providers/naver.provider.js'
import { GoogleProvider } from '@/modules/auth/providers/google.provider.js'

// dto
import { LoginDto } from '@/modules/auth/dto/login.dto.js'
import { SocialLoginDto } from '@/modules/auth/dto/social-login.dto.js'
import { LogoutDto } from '@/modules/auth/dto/logout.dto.js';
import { RegisterDto } from '@/modules/auth/dto/register.dto.js'
import { SendVerificationCodeDto } from '@/modules/auth/dto/send-verification-code.dto.js'
import { VerifyEmailDto } from '@/modules/auth/dto/verify-email.dto.js'

// types
import type { SocialProfile, SocialProvider } from '@/modules/auth/types/auth.js'
import type { RefreshUser } from '@/modules/auth/types/auth.ts';
import type { Role, Provider } from '@/generated/prisma/enums.js';


@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
    
    private readonly kakao: KakaoProvider,
    private readonly naver: NaverProvider,
    private readonly google: GoogleProvider,
  ){}
  
  // 로그인
  async login(dto: LoginDto) {
    const { email, password, device } = dto;

    // DB Email 중복 조회
    const existingUser = await this.prisma.user.findUnique({
      where: { email }
    })

    // Email 확인
    if(!existingUser || !existingUser.password) {
      throw new UnauthorizedException(
        '이메일 또는 비밀번호가 일치하지 않습니다.'
      )
    }

    // 비밀번호 검증
    const isPasswordValid = await bcrypt.compare(password, existingUser.password)

    // 비밀번호 확인 
    if(!isPasswordValid) {
      throw new UnauthorizedException(
        '이메일 또는 비밀번호가 일치하지 않습니다.'
      )
    }
    
    // 토큰 생성 및 DB 저장
    const { accessToken, refreshToken } = await this.issueTokens(existingUser);

    await this.prisma.token.create({
      data: {
        userId: existingUser.id,
        refresh_token: this.hash(refreshToken),
        device,
        expiresAt: new Date(
          Date.now() + Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')) * 1000
        )
      }
    })
    
    return {
      accessToken,
      refreshToken
    }
  }

  // 소셜 로그인
  async socialLogin(dto: SocialLoginDto) {
    const { provider, token, device } = dto;

    // 토큰 검증
    const profile = await this.socialProviders[provider].verify(token)

    // 유저 조회
    let social = await this.prisma.social.findUnique({
      where: { provider_providerId: { provider: dto.provider, providerId: profile.providerId } },
      include: { user: true },
    })


    // 유저 x -> 회원가입
    if(!social) {
      if(profile.email) {
        const exists = await this.prisma.user.findUnique({ where: { email: profile.email }})  
        if(exists) throw new ConflictException('이미 해당 이메일로 가입된 계정이 있어요.')
        }
      
      social = await this.prisma.social.create({
        data: {
          provider,
          providerId: profile.providerId,
          user: {
            create: {
              email: profile.email
            }
          }
        },
        include: { 
          user: true
        }
      })
    }
    
    // 토큰 생성 및 DB 저장
    const { accessToken, refreshToken } = await this.issueTokens({ id: social.userId, role: social.user.role })

    await this.prisma.token.create({
      data: {
        userId: social.userId,
        refresh_token: this.hash(refreshToken),
        device,
        expiresAt: new Date(
          Date.now() +
          Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')) * 1000
        )
      }
    })
      
    return {
      accessToken,
      refreshToken
    }
  }


  // 회원가입
  async register(dto: RegisterDto) {
    const { email, password, marketingAgreed  } = dto;

    const record = await this.prisma.emailVerification.findUnique({ where: { email }})

    // 유효성 검사
    if(!record?.verifiedAt || record.expiresAt < new Date()) {
      throw new BadRequestException('이메일 인증이 필요합니다.')
    }

    const exists = await this.prisma.user.findUnique({ where: { email }})
    if(exists) throw new ConflictException('이미 가입된 이메일입니다.')

    // 비밀번호 해싱
    const hashed = await bcrypt.hash(password, 10)
    
    // 디비 신규 추가
    await this.prisma.user.create({
      data: { 
        email, 
        password: hashed,
        terms: {
          create: [
            { type: 'TERMS', version: 'v1', agreed: true },
            { type: 'PRIVACY', version: 'v1', agreed: true },
            { type: 'MARKETING', version: 'v1', agreed: marketingAgreed },
          ]
        } 
      }
    })

    // 일회성 인증 메일 삭제
    await this.prisma.emailVerification.delete({ where: { email }})

    return { message: '회원가입이 완료되었습니다.' }
  }
  

  // 회원가입 - 메일 발송
  async sendVerificationCode(dto: SendVerificationCodeDto) {
    const { email } = dto;

    // 이메일 중복 확인
    const existing = await this.prisma.user.findUnique({
      where: { email }
    })   

    if(existing) throw new ConflictException('이미 가입된 이메일입니다.');

    // 코드 생성 및 적재
    const code = randomInt(100000, 1000000).toString();
    
    await this.prisma.emailVerification.upsert({
      where: { email },
      create: { email, code, expiresAt: new Date(Date.now() + 5 * 60_000) }, // 5분
      update: { code, expiresAt: new Date(Date.now() + 5 * 60_000), attempts: 0, verifiedAt: null }
    })

    // 인증 발송
    await this.mailService.sendMail(email, '[title] title', `[text] ${code}`);

    return { message: '인증 발송' };
  }


  // 회원가입 - 메일 인증
  async verifyEmail(dto: VerifyEmailDto) {
    const { email, code } = dto;

    const record = await this.prisma.emailVerification.findUnique({ where: { email }});

    // 인증번호 만료 확인
    if(!record || record.expiresAt < new Date()) {
      throw new BadRequestException('인증번호가 만료되었거나 요청 내역이 없습니다.')
    }

    // 시도 횟수 초과
    if(record.attempts >= 5) {
      throw new BadRequestException('시도 횟수를 초과했습니다. 인증번호를 다시 받아주세요.');
    }

    // 인증번호 일치 확인
    if(record.code !== code) {
      await this.prisma.emailVerification.update({
        where: { email },
        data: { attempts: { increment: 1 }}
      })
      throw new BadRequestException('인증번호가 일치하지 않습니다.')
    }

    // 인증 성공
    await this.prisma.emailVerification.update({
      where: { email },
      data: { verifiedAt: new Date(), expiresAt: new Date(Date.now() + 30 * 60_000) }
    })
    
    return { message: '이메일 인증 완료' };
  }


  // 토큰 재발급
  async refresh(user: RefreshUser) {
    const hashed = this.hash(user.refreshToken);

    const stored = await this.prisma.token.findFirst({
      where: { userId: user.sub, refresh_token: hashed },
    })

    // DB에 저장된 토큰인지 확인
    if(!stored) throw new UnauthorizedException();

    // 유저 조회
    const dbUser = await this.prisma.user.findUnique({ where: { id: user.sub }})
    if(!dbUser) throw new UnauthorizedException();


    // 새 토큰 발급
    const { accessToken, refreshToken } = await this.issueTokens(dbUser)


    // 기존 토큰 삭제 + 새 토큰 저장
    await this.prisma.$transaction([
      this.prisma.token.deleteMany({
        where: { userId: user.sub, refresh_token: hashed }
      }),
      this.prisma.token.create({
        data: {
          userId: dbUser.id,
          refresh_token: this.hash(refreshToken),
          device: stored.device,
          expiresAt: new Date(
            Date.now() + Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')) * 1000
          )
        }
      })
    ])
    
    return { accessToken, refreshToken };
  }
  
  
  // 로그아웃
  async logout(userId: number, dto: LogoutDto) {
    await this.prisma.token.deleteMany({ where: { userId, device: dto.device }})
    return { message: '로그아웃 되었습니다.' }
  }






  


  // 토큰 발급
  private async issueTokens(user: { id: number; role: Role | null}) {
    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id, // sub - 토큰 소유자 식별값
        role: user.role, // 회원 권한
        type: 'access' // 직접 정의한 토큰 종류
      },
      {
        secret: this.configService.getOrThrow('JWT_ACCESS_SECRET'), // 토큰 서명에 사용하는 비밀키
        expiresIn: Number(this.configService.getOrThrow('JWT_ACCESS_EXPIRES_IN')) // 토큰 만료시간
      }
    )

    const refreshToken = await this.jwtService.signAsync(
      {
        sub: user.id, // sub - 토큰 소유자 식별값
        type: 'refresh', // 직접 정의한 토큰 종류
        jti: randomUUID() // 토큰별 고유 식별자
      },
      {
        secret: this.configService.getOrThrow('JWT_REFRESH_SECRET'), // 토큰 서명에 사용하는 비밀키
        expiresIn: Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')) // 토큰 만료시간
      }
    )

    return { accessToken, refreshToken };
  }

  // 암호화 
  private hash(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  // 소셜 검증
  private get socialProviders(): Record<Provider, SocialProvider> {
    return { kakao: this.kakao, naver: this.naver, google: this.google }
  }
}