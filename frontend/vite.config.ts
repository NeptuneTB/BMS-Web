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
