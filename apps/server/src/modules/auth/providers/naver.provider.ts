import { Injectable, UnauthorizedException } from '@nestjs/common'

import type { SocialProfile, SocialProvider } from '@/modules/auth/types/auth.js'

@Injectable()
export class NaverProvider implements SocialProvider {
  async verify(accessToken: string): Promise<SocialProfile> {
    const res = await fetch('https://openapi.naver.com/v1/nid/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    
    const data = await res.json()

    // 네이버는 성공해도 body에 resultcode '00'이 와서 같이 확인
    if (!res.ok || data.resultcode !== '00') {
      throw new UnauthorizedException('네이버 인증에 실패했어요.')
    }

    return {
      providerId: data.response.id,
      email: data.response.email
    }
  }
}