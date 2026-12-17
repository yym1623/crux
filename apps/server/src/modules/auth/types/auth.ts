export type AccessUser = {
  sub: number;   // 유저 id
  role: string;  // 권한
};

export type RefreshUser = {
  sub: number;           // 유저 id
  jti: string;           // 토큰 고유 id
  refreshToken: string;  // 원본 refresh 토큰 (DB 해시 대조용)
};


export type SocialProfile = { providerId: string; email?: string; nickname?: string }
export interface SocialProvider {
  verify(token: string): Promise<SocialProfile>
}


