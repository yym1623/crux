import { useMutation } from '@tanstack/react-query'
import { refresh } from '@/features/auth/api/refresh'


export function useRefresh() {
  return useMutation({
    mutationKey: ['refresh'],
    mutationFn: refresh,
  })
}