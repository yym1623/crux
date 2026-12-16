import axios from 'axios'

export function logError(tag: string, error: unknown) {
  if (!__DEV__) return // 개발일때만
  if (axios.isAxiosError(error)) return   // 인터셉터가 이미 찍음
  console.log(`[${tag}]`, error)
}