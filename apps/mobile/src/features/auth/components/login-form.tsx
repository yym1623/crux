import axios from 'axios'

// components
import { Button, ButtonText } from '@/shared/components/ui/button'
import { Form } from '@/shared/components/fields/form'
import { Input } from '@/shared/components/fields/input'

// schemas
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas/login.schema'

// hooks
import { useLogin } from '@/features/auth/hooks/use-login'

// stroes
import { useAuthStore } from '@/shared/stores/useAuthStore'

type Props = {
  onSuccess: () => void
}


export function LoginForm({ onSuccess }: Props) {
  const { mutateAsync, isPending } = useLogin()
  
  const signIn = useAuthStore((state) => state.signIn)

  // 로그인
  async function handleLogin(values: LoginFormValues) {
    try {
      const data = await mutateAsync(values)
      await signIn(data.accessToken, data.refreshToken)
      
      onSuccess()
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data?.message)
      }
    }
  }

  
  return (
    <Form
      schema={loginSchema}
      options={{
        defaultValues: {
          email: '',
          password: ''
        },
      }}
      onSubmit={handleLogin}
      className="gap-4"
    >
      {({ control, formState }, submit) => (
        <>
          <Input
            control={control}
            name="email"
            label="이메일"
            placeholder="이메일을 입력해주세요"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            control={control}
            name="password"
            label="비밀번호"
            placeholder="비밀번호를 입력해주세요"
            secureTextEntry
          />

          <Button
            isDisabled={isPending || formState.isSubmitting}
            onPress={() => submit()}
          >
            <ButtonText>로그인</ButtonText>
          </Button>
        </>
      )}
    </Form>
  )
}