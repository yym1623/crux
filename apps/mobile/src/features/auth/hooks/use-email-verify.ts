import { useMutation } from '@tanstack/react-query'
import { emailVerify } from '@/features/auth/api/email-verify'


export function useEmailVerify() {
  return useMutation({
    mutationKey: ['emailVerify'],
    mutationFn: emailVerify,
  })
}