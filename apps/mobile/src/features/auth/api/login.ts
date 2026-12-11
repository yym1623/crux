import { Platform } from 'react-native'
import api from '@/shared/api/instance'

import type { LoginPayload, LoginResponse } from '@/features/auth/types/login'

export const login = async (payload: LoginPayload) => {
  const { data } = await api.post<LoginResponse>('/auth/login', {
    ...payload,
    device: Platform.OS
  })
  return data
}