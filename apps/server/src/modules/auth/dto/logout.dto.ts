import { IsEnum } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger';

import { Device } from '@/generated/prisma/enums.js';

export class LogoutDto {
  @ApiProperty({ example: 'android', description: '디바이스', enum: Device })
  @IsEnum(Device)
  device: Device
}