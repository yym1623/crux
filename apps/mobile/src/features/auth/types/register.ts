export type RegisterPayload = {
  email: string
  password: string
  marketingAgreed: boolean
}

export type RegisterResponse = {
  accessToken: string
  refreshToken: string
}