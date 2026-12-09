import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // DATABASE_URL이 없는 환경(배포 서버의 설치 단계 등)에서도 `prisma generate`가 실패하지 않도록 기본값을 둡니다.
    // generate는 DB에 연결하지 않으므로 이 값은 클라이언트 코드 생성에만 쓰입니다.
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  },
});
