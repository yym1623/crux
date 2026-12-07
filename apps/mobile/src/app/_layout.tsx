import { Stack } from 'expo-router'

import { AppProviders } from '@/shared/providers/AppProviders'
import { useAppInitialize } from '@/shared/hooks/useAppInitialize'

import { useOnboardingStore } from '@/shared/stores/useOnboardingStore'
import { useAuthStore } from '@/shared/stores/useAuthStore'

export default function RootLayout() {
  const { isLoading } = useAppInitialize()

  const isOnboardingCompleted = useOnboardingStore((state) => state.isCompleted)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  // 접근 제한 시 이동할 대체 경로
  const redirectTo = !isOnboardingCompleted
  ? '/onboarding'
  : !isAuthenticated
    ? '/(auth)/sign-in'
    : '/(tabs)'
  
  if (isLoading) return null
  
  return (
    <AppProviders>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Stack.Protected(v3추가) - guard 조건이 true일때만 해당 라우트에 접근 */}

        {/* 온보딩 미완료 */}
        <Stack.Protected guard={!isOnboardingCompleted} redirectTo={redirectTo}>
          <Stack.Screen name="onboarding" />
        </Stack.Protected>

        {/* 온보딩 완료 + 로그인 미완료 */}
        <Stack.Protected guard={isOnboardingCompleted && !isAuthenticated} redirectTo={redirectTo}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        {/* 온보딩 완료 + 로그인 완료 */}
        <Stack.Protected guard={isOnboardingCompleted && isAuthenticated} redirectTo={redirectTo}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>

      </Stack>
    </AppProviders>
  )
}