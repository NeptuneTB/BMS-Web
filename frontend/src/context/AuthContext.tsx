import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as authApi from '../api/auth.api'
import type { Account } from '../types/account'
import { AuthContext, type AuthState } from './auth-context'

/** เก็บบัญชีที่ล็อกอิน + login / logout / สลับบัญชี (ใช้ AuthContext จาก ./auth-context) */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Account | null>(null)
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
