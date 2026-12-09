import { Injectable } from '@nestjs/common';

import { LoginDto } from './dto/login.dto.js'
import { RegisterDto } from './dto/register.dto.js'


@Injectable()
export class AuthService {
  login(dto: LoginDto) {
    const { email, password } = dto;

    // email -> db 이메일 기준 회원 조회
      // no -> 에러
      // yes -> 비밀번호 검증 -> Token + 사용자 정보

    // 처리 결과
      // 성공 -> 존재
      // 실패 -> 이메일 or 비밀번호 틀림
      // 실패 -> 이메일 존재 x

    // 토큰 반환 -> 엑세스, 리프레시
      // -> 리프레시는 db에 저장 (나중에 프론트 엑세스 토큰으로 리프레시 만료가 아니면 갱신, 만료면 디비에서 삭제)
    
    
    return {}
  }

  register(dto: RegisterDto) {
    const { email, password } = dto;
    
    return {}
  }
}