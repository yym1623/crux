import { IsEmail, IsString, MinLength, MaxLength, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'test@example.com', description: '이메일' })
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({ example: 'Password123', description: '비밀번호' })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;


  @IsBoolean()
  marketingAgreed: boolean
}