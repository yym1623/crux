import { useMutation } from '@tanstack/react-query'
import { logout } from '@/features/auth/api/logout'


export function useLogout() {
  return useMutation({
    mutationKey: ['logout'],
    mutationFn: logout,
  })
}