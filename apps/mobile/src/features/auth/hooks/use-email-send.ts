import { useMutation } from '@tanstack/react-query'
import { emailSend } from '@/features/auth/api/email-send'


export function useEmailSend() {
  return useMutation({
    mutationKey: ['emailSend'],
    mutationFn: emailSend,
  })
}