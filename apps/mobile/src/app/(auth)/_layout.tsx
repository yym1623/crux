import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

// sdk
import NaverLogin from '@react-native-seoul/naver-login'
import { GoogleSignin } from '@react-native-google-signin/google-signin'


export default function AuthLayout() {
  const NAVER_CLIENT_ID = process.env.EXPO_PUBLIC_NAVER_CLIENT_ID;
  const NAVER_CLIENT_SECRET = process.env.EXPO_PUBLIC_NAVER_CLIENT_SECRET;
  
  useEffect(() => {
    // naver
    NaverLogin.initialize({
      appName: 'crux',
      consumerKey: NAVER_CLIENT_ID!,
      consumerSecret: NAVER_CLIENT_SECRET!,
      serviceUrlSchemeIOS: 'com.yyms.crux',
      disableNaverAppAuthIOS: true, // 네이버 앱 없이 웹으로 로그인
    });

    // google
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    })
  }, [])


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  )
}
