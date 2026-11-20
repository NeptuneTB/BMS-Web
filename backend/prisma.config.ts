import { defineConfig, env } from 'prisma/config';

// Prisma 7 ไม่โหลด .env เอง: โหลดจาก .env ถ้ามี (CI/production ส่ง env มาตรง ๆ)
try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มีไฟล์ .env
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node --experimental-strip-types prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
