import { IsEnum, IsString } from 'class-validator'
import { Device, Provider } from '@/generated/prisma/enums.js';

export class SocialLoginDto {
  @IsEnum(Provider) // enum (kakao, naver, google)
  provider: Provider

  @IsString()
  token: string // kakao, naver - accessToken, google - idToken

  @IsEnum(Device)
  device: Device
}