import { useRouter } from 'expo-router'
import { Platform } from 'react-native'

// sdk
import { login } from '@react-native-seoul/kakao-login'
import NaverLogin from '@react-native-seoul/naver-login';
import {
  GoogleSignin,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin'

// components
import { View } from 'react-native'
import { Button, ButtonText } from '@/shared/components/ui/button';

// hooks
import { useSocialLogin } from '@/features/auth/hooks/use-social-login'
// stroes
import { useAuthStore } from '@/shared/stores/useAuthStore'

type SocialButton = { provider:  'kakao' | 'naver' | 'google'; label: string }

const BUTTONS: SocialButton[] = [
  { provider: 'kakao', label: '카카오로 시작하기' },
  { provider: 'naver', label: '네이버로 시작하기' },
  { provider: 'google', label: '구글로 시작하기' },
]


export function SocialLoginField() {
  const router = useRouter()
  
  const { mutateAsync, isPending } = useSocialLogin()

  const signIn = useAuthStore((state) => state.signIn)

  async function handleSocialLoginAction(e: SocialButton) {
    let token: string | null = null
    
    
    switch(e.provider) {
      case 'kakao':
        const { accessToken } = await login()

        if(accessToken) token = accessToken
        
        break
      case 'naver':
        const { successResponse } = await NaverLogin.login()

        if(successResponse) token = successResponse.accessToken

        break
      case 'google':
        await GoogleSignin.hasPlayServices()
        const response = await GoogleSignin.signIn()

        
        if (isSuccessResponse(response)) {
          const { idToken } = await GoogleSignin.getTokens()

          if(idToken) token = idToken
        }
        
        break
    }
    
    if (!token) return
    
    
    const data = await mutateAsync({ provider: e.provider, token, device: Platform.OS as 'ios' | 'android'  })
    
    await signIn(data.accessToken, data.refreshToken)
    router.replace('/(tabs)')
    
  }

  return (
    <View>
      {BUTTONS.map((e) => (
        <Button key={e.provider} isDisabled={isPending} onPress={() => handleSocialLoginAction(e)} className="h-14 w-full rounded-2xl bg-primary mb-2">
          <ButtonText className="text-lg font-semibold text-primary-foreground">
            {e.label}
          </ButtonText>
        </Button>
      ))}
    </View>
  )
}