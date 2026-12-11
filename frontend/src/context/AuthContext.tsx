import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import * as authApi from '../api/auth.api'
import { setUnauthorizedHandler } from '../api/client'
import { toast } from '../hooks/useToast'
import type { User } from '../types/user'
import { AuthContext, type AuthState } from './auth-context'

/** เก็บบัญชีที่ล็อกอิน + login / logout (ใช้ AuthContext จาก ./auth-context) — เปลี่ยนบัญชีต้อง Logout แล้ว Login ใหม่ */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const qc = useQueryClient()
  const loggedIn = useRef(false)
  useEffect(() => {
    loggedIn.current = !!user
  }, [user])

  // API ตอบ 401 ขณะล็อกอินอยู่ (session หมดอายุ / ถูกเพิกถอน) → ล้างสถานะ แล้ว ProtectedRoute พาไปหน้าล็อกอิน
  useEffect(() => {
    setUnauthorizedHandler(() => {
      if (!loggedIn.current) return
      loggedIn.current = false // กัน request 401 หลายตัวพร้อมกันเรียกซ้ำ
      setUser(null)
      qc.clear()
      toast('เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่', 'err')
    })
    return () => setUnauthorizedHandler(null)
  }, [qc])

  const refresh = useCallback(async () => {
    setUser(await authApi.me())
  }, [])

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
