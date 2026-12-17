import { Injectable, UnauthorizedException } from '@nestjs/common'

import type { SocialProfile, SocialProvider } from '@/modules/auth/types/auth.js'


@Injectable()
export class KakaoProvider implements SocialProvider {
  async verify(accessToken: string): Promise<SocialProfile> {
    const res = await fetch('https://kapi.kakao.com/v2/user/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    
    if (!res.ok) throw new UnauthorizedException('카카오 인증에 실패했어요.')
      
    const data = await res.json() 
    
    return {
      providerId: String(data.id),
      email: data.kakao_account?.email
    }
  }
}