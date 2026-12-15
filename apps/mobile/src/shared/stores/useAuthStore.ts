import { create } from 'zustand'
import * as SecureStore from 'expo-secure-store'

const ACCESS = 'accessToken'
const REFRESH = 'refreshToken'

type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean

  initialize: () => Promise<void>
  signIn: (accessToken: string, refreshToken: string) => Promise<void>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,

  // 초기화: 저장된 토큰 복원
  initialize: async () => {
    try {
      const accessToken = await SecureStore.getItemAsync(ACCESS)
      const refreshToken = await SecureStore.getItemAsync(REFRESH)

      set({ accessToken, refreshToken, isAuthenticated: !!accessToken })
    } catch (error) {
      console.error(error)
    } finally {
      set({ isLoading: false })
    }
  },

  // 로그인
  signIn: async (accessToken, refreshToken) => {
    await SecureStore.setItemAsync(ACCESS, accessToken)
    await SecureStore.setItemAsync(REFRESH, refreshToken)

    set({ accessToken, refreshToken, isAuthenticated: true })
  },

  // 로그아웃
  signOut: async () => {
    await SecureStore.deleteItemAsync(ACCESS)
    await SecureStore.deleteItemAsync(REFRESH)

    set({ accessToken: null, refreshToken: null, isAuthenticated: false })
  },
}))