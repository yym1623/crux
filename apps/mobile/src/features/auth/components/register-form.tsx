import { useState } from 'react'
import { View, Pressable, Text } from 'react-native'

// components
import { Button, ButtonText } from '@/shared/components/ui/button'
import { Form } from '@/shared/components/fields/form'
import { Input } from '@/shared/components/fields/input'

import { EmailVerifyField } from '@/features/auth/components/email-verify-field'
import { TermsField, type Agreed } from '@/features/auth/components/terms-field'

// schemas
import { registerSchema, type RegisterFormValues } from '@/features/auth/schemas/register.schema'

// hooks
import { useRegister } from '@/features/auth/hooks/use-register'

type Step = (typeof STEPS)[number]
type Props = {
  onSuccess: () => void
  onExit: () => void
}

const STEPS = ['terms', 'email', 'password'] as const


export function RegisterForm({ onSuccess, onExit }: Props) {
  const { mutateAsync, isPending } = useRegister()

  const [step, setStep] = useState<Step>('terms')

  const [agreed, setAgreed] = useState<Agreed>({ age: false, service: false, privacy: false, marketing: false }) // terms
  const [verified, setVerified] = useState<boolean>(false) // email

  const requiredOk = agreed.age && agreed.service && agreed.privacy
  const stepIndex = STEPS.indexOf(step)

  // step 뒤로가기
  function handleBack() {
    if(stepIndex === 0) return onExit()
    setStep(STEPS[stepIndex - 1])
  }
  
  // 회원가입
  async function handleRegister(values: RegisterFormValues) {
    const { confirmPassword, ...rest } = values
    try {
      await mutateAsync({ ...rest , marketingAgreed: agreed.marketing })
      onSuccess()
    } catch (error) {
      console.error('로그인 실패', error)
    }
  }


  return (
    <View className="flex-1">
      {/* 상단: 뒤로가기 + 진행 바 */}
      <Pressable className="self-start py-3 pr-4" onPress={handleBack}>
        <Text className="text-2xl">←</Text>
      </Pressable>
  
      <View className="h-0.5 bg-gray-200">
        <View
          className="h-0.5 bg-black"
          style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
        />
      </View>
  
      <Form
        schema={registerSchema}
        options={{
          mode: 'onTouched',
          defaultValues: { email: '', password: '', confirmPassword: '' },
        }}
        onSubmit={handleRegister}
        className="flex-1 pb-4"
      >
        {({ control, trigger }, submit) => (
          <>
            {/* 1. 약관 */}
            {step === 'terms' && (
              <>
                <TermsField agreed={agreed} onChange={setAgreed} />
                <Button className="rounded-xl" isDisabled={!requiredOk} onPress={() => setStep('email')}>
                  <ButtonText>동의하고 가입하기</ButtonText>
                </Button>
              </>
            )}
  
            {/* 2. 이메일 */}
            {step === 'email' && (
              <>
                <View className="flex-1 gap-6 pt-8">
                  <Text className="text-2xl font-bold leading-9">가입에 사용할{'\n'}이메일을 입력해주세요.</Text>
                  <EmailVerifyField control={control} trigger={trigger} verified={verified} onVerified={setVerified} />
                </View>
                <Button className="rounded-xl" isDisabled={!verified} onPress={() => setStep('password')}>
                  <ButtonText>다음</ButtonText>
                </Button>
              </>
            )}
  
            {/* 3. 비밀번호 */}
            {step === 'password' && (
              <>
                <View className="flex-1 gap-6 pt-8">
                  <Text className="text-2xl font-bold leading-9">사용할{'\n'}비밀번호를 입력해주세요.</Text>
                  <View className="gap-4">
                    <Input control={control} name="password" label="비밀번호" secureTextEntry />
                    <Input control={control} name="confirmPassword" label="비밀번호 확인" secureTextEntry />
                  </View>
                </View>
                <Button className="rounded-xl" isDisabled={isPending} onPress={() => submit()}>
                  <ButtonText>회원가입</ButtonText>
                </Button>
              </>
            )}
          </>
        )}
      </Form>
    </View>
  )
}