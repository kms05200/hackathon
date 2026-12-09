# Hackathon Starter

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Prisma 7 (SQLite)

## 시작하기

```bash
npm install                 # postinstall에서 Prisma Client 자동 생성
cp .env.example .env        # DATABASE_URL 설정
npm run db:migrate          # DB 생성 + 마이그레이션 적용
npm run db:seed             # 샘플 데이터 (선택)
npm run dev                 # http://localhost:3000
```

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` / `npm start` | 프로덕션 빌드 / 실행 |
| `npm run lint` / `npm run typecheck` | ESLint / 타입 검사 |
| `npm run db:migrate` | 스키마 변경 → 마이그레이션 생성·적용 + 클라이언트 재생성 |
| `npm run db:push` | 마이그레이션 파일 없이 스키마를 DB에 바로 반영 (빠른 프로토타이핑용) |
| `npm run db:seed` | `prisma/seed.ts` 실행 |
| `npm run db:studio` | Prisma Studio (DB GUI) |
| `npm run db:reset` | DB 초기화 후 마이그레이션 재적용 |

## 구조

```
prisma/
  schema.prisma     # 데이터 모델
  seed.ts           # 시드 스크립트
  migrations/       # 마이그레이션 파일
prisma.config.ts    # Prisma 설정 (DB URL, 시드 명령)
src/
  app/              # App Router 페이지
  lib/prisma.ts     # PrismaClient 싱글턴 (서버 전용)
  generated/prisma/ # 생성된 Prisma Client (gitignore)
```

## 배포

현재는 **DB를 사용하지 않는 상태**라 환경 변수 없이 그대로 배포됩니다 (Vercel 등에서 `next build` 기본 설정).
Prisma 패키지·스키마·마이그레이션은 나중에 쓸 수 있도록 남아 있지만, 앱 런타임에서는 import하지 않습니다.

> DB를 다시 쓰기 시작할 때: SQLite 파일은 서버리스 배포 환경에서 유지되지 않으므로,
> 배포용으로는 PostgreSQL(Neon, Supabase, Prisma Postgres 등)로 바꾸고 배포 환경에 `DATABASE_URL`을 설정하세요.

## 참고

- 서버 컴포넌트, Server Action, Route Handler에서 `import { prisma } from "@/lib/prisma"`로 사용합니다.
- `cacheComponents`가 켜져 있으므로 DB를 조회하는 컴포넌트는 `<Suspense>`로 감싸고, 쿼리 전에 `await connection()`을 호출하세요 ([src/app/page.tsx](src/app/page.tsx) 참고).
- PostgreSQL로 바꾸려면 `schema.prisma`의 `provider`를 `postgresql`로 바꾸고, `@prisma/adapter-pg`로 어댑터를 교체하면 됩니다.
