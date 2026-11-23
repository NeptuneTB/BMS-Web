/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   สร้าง 'กล่องข้อมูลกลาง' ของการล็อกอิน (AuthContext) ว่าตอนนี้ใครล็อกอินอยู่ และมีฟังก์ชัน login /
 *   logout อะไรบ้าง ให้ทุกหน้าหยิบไปใช้
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - context/AuthContext.tsx
 *   - hooks/useAuth.ts
 * ── จบคู่มือไฟล์ ──
 */
import { createContext } from 'react'
import type { User } from '../types/user'

export interface AuthState {
  user: User | null
  /** ตรวจสถานะล็อกอินครั้งแรกเสร็จแล้ว */
  ready: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)
