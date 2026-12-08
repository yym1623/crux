import api from '@/shared/api/instance'

import type { RegisterPayload, RegisterResponse } from '@/features/auth/types/register'

export const register = async (payload: RegisterPayload) => {
  const { data } = await api.post<RegisterResponse>('/register', payload)
  return data
}