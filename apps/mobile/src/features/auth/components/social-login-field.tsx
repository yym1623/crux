// sdk
import NaverLogin from '@react-native-seoul/naver-login';

// components
import { View } from 'react-native'
import { Button, ButtonText } from '@/shared/components/ui/button';


type SocialButton = { provider:  'kakao' | 'naver' | 'google'; label: string }

const BUTTONS: SocialButton[] = [
  { provider: 'kakao', label: '카카오로 시작하기' },
  { provider: 'naver', label: '네이버로 시작하기' },
  { provider: 'google', label: '구글로 시작하기' },
]


export function SocialLoginField() {

  async function handleSocialLoginAction(e: SocialButton) {
    switch(e.provider) {
      case 'kakao':
        break
      case 'naver':
        const naverResponse = await NaverLogin.login();

        if(naverResponse) {
          // naverResponse.successResponse.accessToken // accessToken
        }
        

        break
      case 'google':
        break
    }
  }

  return (
    <View>
      {BUTTONS.map((e) => (
        <Button key={e.provider} onPress={() => handleSocialLoginAction(e)} className="h-14 w-full rounded-2xl bg-primary mb-2">
          <ButtonText className="text-lg font-semibold text-primary-foreground">
            {e.label}
          </ButtonText>
        </Button>
      ))}
    </View>
  )
}