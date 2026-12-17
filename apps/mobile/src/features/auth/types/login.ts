export type LoginPayload = {
  email: string
  password: string
}

export type SocialLoginPayload = {
  provider: string
  token: string
  device: 'ios' | 'android'
}

export type LoginResponse = {
  accessToken: string
  refreshToken: string
}