/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวจัดการการล็อกอินจริง: ตอนเปิดเว็บจะถามว่าใครล็อกอินอยู่ (auth.api) แล้วเก็บไว้ในกล่องข้อมูลกลาง
 *   พร้อมฟังก์ชันเข้าสู่ระบบ / ออกจากระบบ / สลับบัญชี
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - api/auth.api.ts
 *   - context/auth-context.ts
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/providers/AppProviders.tsx
 * ── จบคู่มือไฟล์ ──
 */
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as authApi from '../api/auth.api'
import type { User } from '../types/user'
import { AuthContext, type AuthState } from './auth-context'

/** เก็บบัญชีที่ล็อกอิน + login / logout / สลับบัญชี (ใช้ AuthContext จาก ./auth-context) */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    setUser(await authApi.me())
  }, [])

  // ตอนเปิดเว็บ: ถามว่าล็อกอินอยู่หรือไม่
  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .finally(() => setReady(true))
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const u = await authApi.login(username, password)
    if (!u) throw new Error('Username หรือ Password ไม่ถูกต้อง')
    setUser(u)
  }, [])

  const logout = useCallback(async () => {
    await authApi.logout()
    setUser(null)
  }, [])

  const value = useMemo<AuthState>(() => ({ user, ready, login, logout, refresh }), [user, ready, login, logout, refresh])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
