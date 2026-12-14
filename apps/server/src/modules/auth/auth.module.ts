import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { MailModule } from '@/mail/mail.module.js'

import { AuthController } from '@/modules/auth/auth.controller.js'
import { AuthService } from '@/modules/auth/auth.service.js'

// strategy
import { JwtAccessStrategy } from '@/modules/auth/strategies/jwt-access.strategy.js';
import { JwtRefreshStrategy } from '@/modules/auth/strategies/jwt-refresh.strategy.js';

@Module({
  imports: [JwtModule.register({}), PassportModule, MailModule],
  controllers: [AuthController],
  providers: [AuthService, JwtAccessStrategy, JwtRefreshStrategy],
})

export class AuthModule {}