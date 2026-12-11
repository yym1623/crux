## JWT 토큰 생성 및 인증

### 1. JWT 생성

- 생성 함수: signAsync(payload, options)
  - payload (첫 번째 인자): 사용자 ID, 권한, 토큰 종류 등
  - options (두 번째 인자): 비밀키(secret), 유효기간(expiresIn) 등

- Header: 라이브러리에서 자동 생성
- Payload: 직접 지정한 값 + 발급시간(iat), 만료시간(exp)
- Signature: Header와 Payload를 비밀키로 서명하여 생성

Header + Payload + Secret → 서명 알고리즘 → Signature 생성

최종 JWT = Header.Payload.Signature

※ 비밀키 자체는 JWT에 포함되지 않는다.


### 2. Access Token

- 일반 API 인증에 사용하며 유효기간을 짧게 설정한다.
- DB에 저장하지 않고 프론트에서 관리한다.
- 인증이 필요한 API 요청마다 Authorization 헤더로 전달한다.
- 백에서는 전달받은 Header와 Payload를 기존 비밀키로 서명하여
  Signature를 다시 계산하고 전달받은 Signature와 비교한다.
- 서명, 만료시간, 토큰 종류가 유효하면 인증을 통과한다.
- 인증 성공 시 sub를 기준으로 사용자를 식별한다.
- 개별 세션을 관리하지 않으므로 jti는 필수가 아니다.


### 3. Refresh Token

- Access Token 재발급에 사용하며 유효기간을 길게 설정한다.
- 원본은 프론트에서 관리하고, 해시값은 백의 DB에 저장한다.
- 개별 로그인 세션을 구분하기 위해 jti(randomUUID)를 추가한다.
- Access Token 만료 시 프론트에서 Refresh Token으로 재발급을 요청한다.
- 백에서는 JWT 자체 검증 + DB에 저장된 해시값 및 만료시간을 검증한다.
- 검증 성공 시 새로운 Access Token을 발급한다.
- 보안상 Refresh Token도 새로 발급하고 기존 토큰을 폐기하는 것을 권장한다.
- Refresh Token 만료 시 재로그인을 요구하고 만료된 DB 데이터를 정리한다.
- 로그아웃 시 DB의 Refresh Token을 삭제하고 프론트의 토큰도 제거한다.


### 4. 토큰 고유값 및 동시 로그인

- Header, Payload, 비밀키가 모두 동일하면 동일한 JWT가 생성된다.
- 일반적으로 사용자 ID, 발급시간, 만료시간에 따라 토큰 값이 달라진다.
- JWT 자체가 무조건 랜덤하게 생성되는 것은 아니다.
- Refresh Token은 jti(UUID)를 추가하여 토큰마다 고유하게 생성한다.
- 회원별 여러 Refresh Token을 DB에 저장하여 동시 로그인 및
  개별 세션 관리를 구현한다.
- Access Token은 개별 관리하지 않는 구조이므로 동일해도 문제없다.


### 5. 토큰 보안

- 비밀키는 최초에 randomBytes()로 강력한 랜덤값을 생성한다.
- 생성한 비밀키는 .env에 고정값으로 관리한다.
- Access Token과 Refresh Token의 비밀키는 각각 다르게 설정한다.
- 비밀키를 모르면 유효한 Signature를 위조하기 어렵다.
- Header와 Payload는 외부에서 확인 가능하므로 민감한 정보를 넣지 않는다.
- 비밀키가 유출되면 임의의 JWT를 위조할 수 있으므로 외부 노출을 방지한다.
- .env 자체에 보안 기능이 있는 것은 아니므로 접근 권한 및 Git 관리에 주의한다.
- 로그아웃하더라도 기존 Access Token은 별도 폐기 처리가 없다면
  만료시간까지 유효하므로 유효기간을 짧게 설정한다.


### 6. 핵심 정리

- Access Token  : JWT 자체 검증
- Refresh Token : JWT 자체 검증 + DB 검증

두 토큰은 독립적으로 검증하며,
일반 API 인증에서는 Refresh Token을 조회하지 않는다.