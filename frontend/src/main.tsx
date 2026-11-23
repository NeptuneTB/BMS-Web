/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   จุดเริ่มต้นของหน้าเว็บ — เมื่อเบราว์เซอร์เปิด index.html ไฟล์นี้จะทำงานก่อน: โหลดสีและสไตล์ทั้งหมด
 *   แล้วสั่งให้ React วาดแอป (App.tsx) ลงในหน้า
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - App.tsx
 *   - index.css
 *   - styles/variables.css
 * ── จบคู่มือไฟล์ ──
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/variables.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
