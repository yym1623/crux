import api from '@/shared/api/instance'

import type { SocialLoginPayload, LoginResponse } from '@/features/auth/types/login'

export const socialLogin = async (payload: SocialLoginPayload) => {
  const { data } = await api.post<LoginResponse>('/auth/social-login', payload)
  return data
}