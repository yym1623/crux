import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


// dto예시
// -> swagger dto는 ApiProperty만 있고 그 안에만 적는건지 확인
// -> dto가 class-validator 기준으로 적는거면 해당 라이브러리는 dto적기위해 필수 (nest기본이 없구?) 확인

export class CreateUserDto {
  @ApiProperty({ example: 'test@example.com', description: '이메일' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123', description: '비밀번호' })
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '홍길동', description: '이름' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '길동이', description: '닉네임' })
  @IsNotEmpty()
  nickname: string;
}