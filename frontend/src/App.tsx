/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวแอปทั้งหมดในภาพใหญ่: เปิดระบบเปลี่ยนหน้า (Router) ครอบด้วยบริการกลาง (Providers เช่น ระบบล็อกอิน)
 *   แล้ววางตารางเส้นทางของทุกหน้า (routes.tsx)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - App.css
 *   - app/providers/AppProviders.tsx
 *   - app/router/routes.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - main.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { BrowserRouter } from 'react-router-dom'
import AppProviders from './app/providers/AppProviders'
import { AppRoutes } from './app/router/routes'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  )
}
