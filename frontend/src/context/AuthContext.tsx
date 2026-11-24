import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as authApi from '../api/auth.api'
import type { User } from '../types/user'
import { AuthContext, type AuthState } from './auth-context'

/** เก็บบัญชีที่ล็อกอิน + login / logout (ใช้ AuthContext จาก ./auth-context) — เปลี่ยนบัญชีต้อง Logout แล้ว Login ใหม่ */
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
