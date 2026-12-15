import api from '@/shared/api/instance'

export const logout = async (user_id: string) => {
  const { data } = await api.post('/auth/logout', { user_id })
  return data
}