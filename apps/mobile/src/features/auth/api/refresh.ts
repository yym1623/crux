import axios from 'axios'

import type { LoginResponse } from '@/features/auth/types/login'

export const refresh = async (token: string) => {
  const { data } = await axios.post<LoginResponse>(
    `${process.env.EXPO_PUBLIC_API_URL}/auth/refresh`,
    { refreshToken: token },
  )
  return data
}