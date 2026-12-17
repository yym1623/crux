import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthService } from '@/modules/auth/auth.service.js'

// dto
import { LoginDto } from '@/modules/auth/dto/login.dto.js'
import { SocialLoginDto } from '@/modules/auth/dto/social-login.dto.js'

import { LogoutDto } from '@/modules/auth/dto/logout.dto.js';
import { RegisterDto } from '@/modules/auth/dto/register.dto.js'
import { SendVerificationCodeDto } from '@/modules/auth/dto/send-verification-code.dto.js'
import { VerifyEmailDto } from '@/modules/auth/dto/verify-email.dto.js'

// guards
import { JwtAccessGuard } from '@/modules/auth/guards/jwt-access.guard.js';
import { JwtRefreshGuard } from '@/modules/auth/guards/jwt-refresh.guard.js';

// custom decorators
import { CurrentUser } from '@/decorators/current-user.decorator.js';

// types
import type { RefreshUser } from '@/modules/auth/types/auth.ts';


@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ){}

  // 로그인
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  // 소셜 로그인
  @Post('social-login')
  socialLogin(@Body() dto: SocialLoginDto) {
    return this.authService.socialLogin(dto)
  }

  
  // 회원가입
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto)
  }
  
  // 회원가입 - 메일 발송
  @Post('email/send')
  sendVerificationCode(@Body() dto: SendVerificationCodeDto) {
    return this.authService.sendVerificationCode(dto)
  }
  
  // 회원가입 - 메일 인증
  @Post('email/verify')
  verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.authService.verifyEmail(dto)
  }
  
  // 토큰 재발급
  @UseGuards(JwtRefreshGuard)
  @Post('refresh')
  refresh(@CurrentUser() user: RefreshUser) {
    return this.authService.refresh(user);
  }

  // 로그아웃
  @UseGuards(JwtAccessGuard)
  @Post('logout')
  logout(@CurrentUser('sub') userId: number, @Body() dto: LogoutDto) {
    return this.authService.logout(userId, dto);
  }  
}