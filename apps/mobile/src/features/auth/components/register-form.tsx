
// components
import { Button, ButtonText } from '@/shared/components/ui/button'
import { Form } from '@/shared/components/fields/form'
import { Input } from '@/shared/components/fields/input'

// schemas
import { registerSchema, type RegisterFormValues } from '@/features/auth/schemas/register.schema'

// hooks
import { useRegister } from '@/features/auth/hooks/use-register'

type Props = {
  onSuccess: () => void
}


export function RegisterForm({ onSuccess }: Props) {

  const { mutateAsync, isPending } = useRegister()

  
  async function handleRegister(values: RegisterFormValues) {
    try {
      const data = await mutateAsync(values)

      onSuccess()
    } catch (error) {
      console.error('로그인 실패', error)
    }
  }


  return (
    <Form
      schema={registerSchema}
      options={{
        mode: 'onTouched',
        defaultValues: {
          email: '',
          password: '',
          confirmPassword: '',
        },
      }}
      onSubmit={handleRegister}
      className="gap-4"
    >
      {({ control, formState }, submit) => (
        <>
          <Input
            control={control}
            name="email"
            label="이메일"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            control={control}
            name="password"
            label="비밀번호"
            secureTextEntry
          />

          <Input
            control={control}
            name="confirmPassword"
            label="비밀번호 확인"
            secureTextEntry
          />

          <Button
            // disabled={login.isPending || formState.isSubmitting}
            onPress={() => submit()}
          >
            <ButtonText>회원가입</ButtonText>
          </Button>
        </>
      )}
    </Form>
  )
}