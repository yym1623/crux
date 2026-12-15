import { useEffect, useState } from 'react'
import { useWatch, type Control, type UseFormTrigger } from 'react-hook-form'

// components
import { View, TextInput } from 'react-native'
import { Button, ButtonText } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/fields/input'

// schemas (zod)
import type { RegisterFormValues } from '@/features/auth/schemas/register.schema'

// hooks
import { useEmailSend } from '@/features/auth/hooks/use-email-send'
import { useEmailVerify } from '@/features/auth/hooks/use-email-verify'

type Props = {
  control: Control<RegisterFormValues>
  trigger: UseFormTrigger<RegisterFormValues>
  verified: boolean
  onVerified: (v: boolean) => void
}

export function EmailVerifyField({ control, trigger, verified, onVerified }: Props) {

  const { mutateAsync: emailSendMutateAsync, isPending: emailSendPending } = useEmailSend()
  const { mutateAsync: emailVerifyMutateAsync, isPending: emailVerifyAsync } = useEmailVerify()

  const isPending = emailSendPending || emailVerifyAsync


  const email = useWatch({ control, name: 'email' }) // 입력 중인 이메일 값
  const [sent, setSent] = useState<boolean>(false)
  const [code, setCode] = useState<string>('')




  // 이메일을 수정하면 인증 상태 초기화
  useEffect(() => {
    onVerified(false)
    setSent(false)
    setCode('')
  }, [email])


  
  // 이메일 발송
  async function handleSend() {
    const isValid = await trigger('email')

    if (!isValid) return
  
    try {
      await emailSendMutateAsync({ email })
      setSent(true)
    } catch (error) {
      console.error(error)
    }
  }


  // 이메일 검증
  async function handleVerify() {

    try {
      await emailVerifyMutateAsync({ email, code })
      onVerified(true)
    } catch (error) {
      console.error(error)
    }
  }


  return (
    <View className="gap-3">
      {/* 이메일 + 발송 버튼 */}
      <View className="flex-row items-end gap-2">
        <View className="flex-1">
          <Input
            control={control}
            name="email"
            label="이메일"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!verified}
          />
        </View>
        <Button
          isDisabled={!email || verified}
          onPress={handleSend}
        >
          <ButtonText>{sent ? '재발송' : '인증번호 받기'}</ButtonText>
        </Button>
      </View>

      {/* 인증번호 입력 (발송 후에만 표시) */}
      {sent && !verified && (
        <View className="flex-row items-center gap-2">
          <TextInput
            className="flex-1 rounded-lg border border-gray-300 px-3 py-3"
            value={code}
            onChangeText={(value) => setCode(value.replace(/[^0-9]/g, ''))}
            placeholder="인증번호 6자리"
            keyboardType="number-pad"
            maxLength={6}
          />
          <Button isDisabled={code.length < 6} onPress={handleVerify}>
            <ButtonText>확인</ButtonText>
          </Button>
        </View>
      )}
    </View>
  )
}