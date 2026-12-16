import api from '@/shared/api/instance'

export const logout = async (payload: { device: 'ios' | 'android' }) => {
  const { data } = await api.post('/auth/logout', payload)
  return data
}