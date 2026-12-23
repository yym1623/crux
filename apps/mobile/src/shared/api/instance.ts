import axios from 'axios'
import { router } from 'expo-router'

import { refresh } from '@/features/auth/api/refresh'
import { useAuthStore } from '@/shared/stores/useAuthStore'


const instance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 요청: 메모리(zustand)에서 바로 읽음
instance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken

  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})


instance.interceptors.response.use(
  (res) => res,

  async (error) => {
    const original = error.config

    // 로그인/가입 요청의 401은 토큰 만료가 아니라 입력 오류라서 제외
    const isAuthRequest = original.url?.includes('/auth/login') || original.url?.includes('/auth/register') || original.url?.includes('/auth/social-login')

    
    // 401 -> 토큰 재발행 관련
    if (error.response?.status === 401 && !original._retry && !isAuthRequest) {
      original._retry = true

      try {
        const { refreshToken, signIn } = useAuthStore.getState()
        if (!refreshToken) throw new Error('no refresh token')

        const response = await refresh(refreshToken)

        // SecureStore 저장 + zustand 상태 갱신을 한 번에
        await signIn(response.accessToken, response.refreshToken)
        original.headers['Authorization'] = `Bearer ${response.accessToken}`

        return instance(original)
      } catch (e) {
        if (__DEV__) console.log('[REFRESH FAIL]', e)
          
        await useAuthStore.getState().signOut()
        router.replace('/login')

        return Promise.reject(e)
      }
    }

    // 공통 에러 관련
    if (__DEV__ && axios.isAxiosError(error)) {
      console.log(
        `[API ERROR] ${error.config?.method?.toUpperCase()} ${error.config?.url}`,
        error.response?.status,
        error.response?.data,
      )
    }

    return Promise.reject(error)
  }
)


export default instance