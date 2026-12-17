import api from '@/shared/api/instance'

export const emailSend = async ({ email }: { email: string}) => {
  const { data } = await api.post('/auth/email/send', { email })
  return data
}