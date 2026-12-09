import { z } from 'zod'

export type RegisterFormValues  = z.infer<typeof registerSchema>

export const registerSchema = z.object({
  email: z
    .string()
    .min(1, '올바른 이메일을 입력해주세요.')
    .pipe(z.email('올바른 이메일을 입력해주세요.')),

  password: z
    .string()
    .min(8, '비밀번호는 8자 이상 입력해주세요.'),

  confirmPassword: z
    .string()
    .min(1, '비밀번호를 다시 입력해주세요.'),
  }).refine(
    (data) => data.password === data.confirmPassword,
      {
        path: ['confirmPassword'],
        message: '비밀번호가 일치하지 않습니다.',
      },
    )