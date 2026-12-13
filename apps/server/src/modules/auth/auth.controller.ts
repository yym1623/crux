import { Controller, Post, Req, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js'

import { LoginDto } from './dto/login.dto.js'
import { RegisterDto } from './dto/register.dto.js'

// guards
import { JwtAccessGuard } from './guards/jwt-access.guard.js';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard.js';

// custom decorators
import { CurrentUser } from '../../decorators/current-user.decorator.js';

// types
import type { RefreshUser } from './types/auth.ts';
import type { Device } from '../../generated/prisma/enums.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ){}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }
  
  
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto)
  }

  @UseGuards(JwtRefreshGuard)
  @Post('refresh')
  refresh(@CurrentUser() user: RefreshUser) {
    return this.authService.refresh(user);
  }

  @UseGuards(JwtAccessGuard)
  @Post('logout')
  logout(@CurrentUser('sub') userId: string, @Body('device') device: Device) {
    return this.authService.logout(userId, device);
  }  
}