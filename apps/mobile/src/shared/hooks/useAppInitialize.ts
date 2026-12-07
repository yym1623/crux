import { useEffect } from 'react'
import * as SplashScreen from 'expo-splash-screen'

// stores
import { useOnboardingStore } from '@/shared/stores/useOnboardingStore'
import { useAuthStore } from '@/shared/stores/useAuthStore'

SplashScreen.preventAutoHideAsync()

export function useAppInitialize() {
  // onboarding
  const isOnboardingLoading = useOnboardingStore((state) => state.isLoading)
  const initializeOnboarding = useOnboardingStore((state) => state.initialize)

  // auth
  const isAuthLoading = useAuthStore((state) => state.isLoading)
  const initializeAuth = useAuthStore((state) => state.initialize)

  const isLoading = isOnboardingLoading || isAuthLoading
  


  // 앱 초기화
  useEffect(() => {
    initializeOnboarding()
    initializeAuth()
  }, [initializeOnboarding, initializeAuth])

  
  
  // 스플래시 화면 종료
  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync()
    }
  }, [isLoading])

  

  return { isLoading }
}