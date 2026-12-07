import { create } from 'zustand'
import * as SecureStore from 'expo-secure-store'

// type
type AuthState = {
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean

  initialize: () => Promise<void>
  signIn: (token: string) => Promise<void>
  signOut: () => Promise<void>
}



export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isAuthenticated: false,
  isLoading: true,
  
  // 초기화
  initialize: async () => {
    try {
      const token = await SecureStore.getItemAsync('access_token')
      
      set({
        token,
        isAuthenticated: !!token,
      })
    } catch (error) {
      console.error(error)
    } finally {
      set({ isLoading: false })
    }
  },
  
  // 로그인
  signIn: async (token) => {
    await SecureStore.setItemAsync('access_token', token)
    
    set({
      token,
      isAuthenticated: true,
    })
  },
  
  // 로그아웃
  signOut: async () => {
    await SecureStore.deleteItemAsync('access_token')
    
    set({
      token: null,
      isAuthenticated: false,
    })
  },
}))



/**
 * @description 인증 전역 상태 관리
 * - SecureStore: 인증 토큰 영구 및 보안 저장
 * - Zustand: 실시간 인증 상태 관리
 * - 앱 실행 시 저장된 인증 정보 복원
 */