### Prisma 사용법

1. prisma 관련 명령어 실행 시 -> 루트 기준 prisma.config.ts 기준으로 기본값이 적용된다

```
// prisma.config.ts

import { config } from 'dotenv';
import { defineConfig, env } from "prisma/config";

config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

export default defineConfig({
  schema: "prisma", // schema 실행 경로 설정 -> prisma로만 해놓으면 해당 경로안에 전체기준으로 인식함

  migrations: {
    path: "prisma/migrations", // schema migrations 실행 시 히스토리 생성 경로
  },

  datasource: {
    url: env('DATABASE_URL') // db 연결 경로
  },
});


```

2. 1번 기준으로 같은 루트 경로에 prisma/ 내부에서 작업한다
   1. schema.prisma - prisma client & 사용할 db 설정
   2. migrations - 이력 저장
   3. models - mdels별 스키마 설정 (기존 schema에 모여있던걸 보통 분리한다)
      1. schema 생성 시 1번 설정에서 schema 경로 내부에 prisma 확장자로 설정된 models 를 찾아 자동으로 등록해준다

```
// schema.prisma

// prisma client 생성 설정
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

// 사용할 db 설정
datasource db {
  provider = "postgresql"
}
```

3. 1번기준으로 생성된 prisma client가 src/generated/prisma로 생성된다 (prisma client - prisma models별 메소드)
4. 3번까지 완료하면 명령어 순서로 실행하면서 확인한다
   1. 생성된 db 테이블 기준으로, 연결 메소드를 생성해야 사용이 가능해서 migrate dev -> generate는 연속실행
   2. migrate dev는 prisma/migrations 이력 기준으로 업데이트 및 생성이라 -> 이력이 틀리면 초기화 후 다시해야한다

```
// prisma 명령어 별 순서

$ prisma migrate dev // mdels별 db 테이블 생성
$ prisma generate // models별 sql 메소드 생성

$ pnpm exec prisma validate // prisma 설정 및 문법 검증
$ prisma studio // db 테이블 확인
$ prisma migrate reset // mitgrate 초기화 (모든 db 데이터 삭제)

$ prisma format // schema 간격 재정의
```