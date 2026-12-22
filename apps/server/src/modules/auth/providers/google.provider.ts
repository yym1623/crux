import { Injectable, UnauthorizedException } from '@nestjs/common'
import { OAuth2Client } from 'google-auth-library'

import type { SocialProfile, SocialProvider } from '@/modules/auth/types/auth.js'

@Injectable()
export class GoogleProvider implements SocialProvider {
  private readonly client = new OAuth2Client()

  async verify(idToken: string): Promise<SocialProfile> {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_WEB_CLIENT_ID, // 앱의 webClientId와 같은 값
      })
      
      const payload = ticket.getPayload()
      if (!payload) throw new Error('empty payload')

      return {
        providerId: payload.sub, // 구글 계정 고유 id
        email: payload.email,
      }
    } catch (err) {
      console.error('[GOOGLE VERIFY FAIL]', err)
      throw new UnauthorizedException('구글 인증에 실패했어요.')
    }
  }
}