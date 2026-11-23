/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตั้งค่า Vite (เครื่องมือที่รันหน้าเว็บตอนพัฒนาและแปลงโค้ดเป็นไฟล์พร้อมใช้งาน) เช่น
 *   ให้คำขอที่ขึ้นต้นด้วย /api ส่งต่อไปที่ backend พอร์ต 3000
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_PORT ?? 5173),
      proxy: {
        // เรียก /api/* แล้วส่งต่อไป backend (NestJS)
        '/api': {
          target: env.VITE_BACKEND_URL ?? 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
  }
})
