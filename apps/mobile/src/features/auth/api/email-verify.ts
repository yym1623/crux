import api from '@/shared/api/instance'

export const emailVerify = async ({ email, code }: { email: string, code: string}) => {
  const { data } = await api.post('/auth/email/verify', { email, code })
  return data
}