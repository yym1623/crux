import { IsEmail, IsString, IsNotEmpty, IsEnum } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger';

import { Device } from '../../../generated/prisma/enums.js';

export class LoginDto {
  @ApiProperty({ example: 'test@example.com', description: '이메일', enum: Device })
  @IsEmail()
  email: string

  @ApiProperty({ example: 'password123', description: '비밀번호' })
  @IsString()
  @IsNotEmpty()
  password: string

  @IsEnum(Device)
  device: Device
}