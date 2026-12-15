import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

// sdk
import NaverLogin from '@react-native-seoul/naver-login'


export default function AuthLayout() {
  const NAVER_CLIENT_ID = process.env.EXPO_PUBLIC_NAVER_CLIENT_ID;
  const NAVER_CLIENT_SECRET = process.env.EXPO_PUBLIC_NAVER_CLIENT_SECRET;
  
  useEffect(() => {
    NaverLogin.initialize({
      appName: 'crux',
      consumerKey: NAVER_CLIENT_ID!,
      consumerSecret: NAVER_CLIENT_SECRET!,
      serviceUrlSchemeIOS: 'com.yyms.crux',
      disableNaverAppAuthIOS: true, // 네이버 앱 없이 웹으로 로그인
    });
  }, [])


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  )
}
