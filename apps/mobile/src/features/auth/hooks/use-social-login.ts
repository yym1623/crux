import { useMutation } from '@tanstack/react-query'
import { socialLogin } from '@/features/auth/api/social-login'


export function useSocialLogin() {
  return useMutation({
    mutationKey: ['social-login'],
    mutationFn: socialLogin,
  })
}