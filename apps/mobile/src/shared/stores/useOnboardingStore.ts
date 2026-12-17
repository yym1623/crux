import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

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