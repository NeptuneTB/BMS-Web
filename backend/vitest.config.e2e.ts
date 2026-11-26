import { defineConfig } from 'vitest/config';

// e2e ใช้ฐานข้อมูล / Redis จริงตาม .env (ต้องรัน dev-up.sh และ seed ด้วย SEED_DEMO_USERS=true ก่อน)
try {
  process.loadEnvFile('.env');
} catch {
  // ไม่มี .env — ใช้ค่าจาก environment
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
