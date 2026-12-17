import { useRouter } from 'expo-router'
import { Button, ButtonText } from '@/shared/components/ui/button';

// components
import { View } from 'react-native'
import { LoginForm } from '@/features/auth/components/login-form'
import { SocialLoginField } from '@/features/auth/components/social-login-field'

export default function LoginScreen() {
  const router = useRouter()

  return (
    <View className="flex-1 items-center justify-center px-6">
      <LoginForm
        onSuccess={async () => {
          router.replace('/(tabs)')
        }}
      />
      <SocialLoginField />


      <Button
            // disabled={login.isPending || formState.isSubmitting}
            onPress={() => router.push('/(auth)/register')}
          >
            <ButtonText>회원가입</ButtonText>
          </Button>
    </View>
  )  
}