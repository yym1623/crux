import { useEffect } from 'react'
import { Stack } from 'expo-router'

import { AppProviders } from '@/shared/providers/AppProviders'

// features
// import { useAuth } from '@/features/auth/hooks/useAuth'
// import { useOnboarding } from '@/features/onboarding/hooks/useOnboarding'

export default function RootLayout() {

  // const { isAuthenticated, isLoading: isAuthLoading } = useAuth()
  // const { isCompleted, isdLooading: isOOnboaradingLoading } = useOnboarding()

  // const isReady = !isAuthLoading && !isOOnboaradingLoading


  // useEffect(() => {
  //   if(isReady) {

  //   }

  // }, [isReady])

  
  return (
    <AppProviders>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Stack.Protected(v3추가) - guard 조건이 true일때만 해당 라우트에 접근 */}

        {/* 온보딩 미완료 */}
        {/* <Stack.Protected guard={!isCompleted}>
          <Stack.Screen name="onboarding" />
        </Stack.Protected> */}

        {/* 온보딩 완료 + 미로그인 */}
        {/* <Stack.Protected guard={isCompleted && !isAuthenticated}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected> */}

        {/* 온보딩 완료 + 로그인 */}
        {/* <Stack.Protected guard={isCompleted && isAuthenticated}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected> */}

      </Stack>
    </AppProviders>
  )
}