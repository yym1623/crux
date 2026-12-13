import { Injectable, UnauthorizedException } from '@nestjs/common';``
import { createHash, randomUUID } from 'node:crypto';
import * as bcrypt from 'bcrypt';

// services
import { PrismaService } from '../../prisma/prisma.service.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

// dto
import { LoginDto } from './dto/login.dto.js'
import { RegisterDto } from './dto/register.dto.js'

// types
import type { RefreshUser } from './types/auth.ts';
import type { Device } from '../../generated/prisma/enums.js';



@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ){}
  
  
  async login(dto: LoginDto) {
    const { email, password, device } = dto;


    // 1. DB Email 중복 조회
    const existingUser = await this.prisma.user.findUnique({
      where: { email }
    })

    // 2. Email 확인
    if(!existingUser || !existingUser.password) { // existingUser.password - 소셜로그인은 비밀번호가 없어서? -> 다른쪽 탄다면 삭제
      throw new UnauthorizedException(
        '이메일 또는 비밀번호가 일치하지 않습니다.'
      )
    }

    // 3. 비밀번호 검증
    const isPasswordValid = await bcrypt.compare(password, existingUser.password)

    // 4. 비밀번호 확인 
    if(!isPasswordValid) {
      throw new UnauthorizedException(
        '이메일 또는 비밀번호가 일치하지 않습니다.'
      )
    }

    // 5. 토큰 생성 및 DB 저장
    const accessToken = await this.jwtService.signAsync(
      {
        sub: existingUser.id, // sub - 토큰 소유자 식별값
        role: existingUser.role, // 회원 권한
        type: 'access' // 직접 정의한 토큰 종류
      },
      {
        secret: this.configService.getOrThrow('JWT_ACCESS_SECRET'), // 토큰 서명에 사용하는 비밀키
        expiresIn: Number(this.configService.getOrThrow('JWT_ACCESS_EXPIRES_IN')) // 토큰 만료시간
      }
    )

    const refreshToken = await this.jwtService.signAsync(
      {
        sub: existingUser.id, // sub - 토큰 소유자 식별값
        type: 'refresh', // 직접 정의한 토큰 종류
        jti: randomUUID() // 토큰별 고유 식별자
      },
      {
        secret: this.configService.getOrThrow('JWT_REFRESH_SECRET'), // 토큰 서명에 사용하는 비밀키
        expiresIn: Number(this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')) // 토큰 만료시간
      }
    )

    
    const hashedRefreshToken = createHash('sha256')
      .update(refreshToken)
      .digest('hex');


    await this.prisma.token.create({
      data: {
        userId: existingUser.id,
        refresh_token: hashedRefreshToken,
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
  
  register(dto: RegisterDto) {
    const { email, password } = dto;
    
    return {}
  }

  async refresh(user: RefreshUser) {
    return {}
  }

  async logout(userId: string, device: Device) {
    return {}
  }
}