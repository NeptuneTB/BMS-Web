/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันเรื่องเข้าสู่ระบบ: login, logout และถามว่าใครล็อกอินอยู่ (me) — ตอนนี้ตอบจากข้อมูลจำลอง
 *   (mocks/handlers.ts)
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - mocks/handlers.ts
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - context/AuthContext.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { User } from '../types/user'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** เข้าสู่ระบบ — คืนบัญชีที่ล็อกอินสำเร็จ */
export async function login(username: string, password: string): Promise<User | null> {
  if (env.useMock) return (await mock()).login(username, password)
  // TODO: POST /auth/login
  return null
}

/** ออกจากระบบ */
export async function logout(): Promise<void> {
  if (env.useMock) return (await mock()).logout()
  // TODO: POST /auth/logout
}

/** บัญชีที่ล็อกอินอยู่ (null = ยังไม่ล็อกอิน) */
export async function me(): Promise<User | null> {
  if (env.useMock) return (await mock()).me()
  // TODO: GET /auth/me
  return null
}
