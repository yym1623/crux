export type AccessUser = {
  sub: string;   // 유저 id
  role: string;  // 권한
};

export type RefreshUser = {
  sub: string;           // 유저 id
  jti: string;           // 토큰 고유 id
  refreshToken: string;  // 원본 refresh 토큰 (DB 해시 대조용)
};