import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

// type
type OnboardingState = {
  isCompleted: boolean
  isLoading: boolean

  initialize: () => Promise<void>
  completeOnboarding: () => Promise<void>
  resetOnboarding: () => Promise<void>
}


export const useOnboardingStore = create<OnboardingState>((set) => ({
  isCompleted: false,
  isLoading: true,

  
  // 초기화
  initialize: async () => {
    try {
      const value = await AsyncStorage.getItem('onboarding')

      set({ isCompleted: value === 'true' })
    } catch (error) {
      console.error(error)
    } finally {
      set({ isLoading: false })
    }
  },

  
  // 저장
  completeOnboarding: async () => {
    await AsyncStorage.setItem('onboarding', 'true')

    set({ isCompleted: true })
  },

  // 삭제
  resetOnboarding: async () => {
    await AsyncStorage.removeItem('onboarding')

    set({ isCompleted: false })
  },
}))





/**
 * @description 온보딩 전역 상태 관리
 * - AsyncStorage -  온보딩 완료 여부 영구 저장 (처음 앱 실행시 조건값으로 사용)
 * - Zustand - 실시간 상태 관리 (스토리지값에 대해 동적 상태조건으로 사용)
 */