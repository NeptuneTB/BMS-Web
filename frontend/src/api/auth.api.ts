import type { Account } from '../types/account'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** เข้าสู่ระบบ — คืนบัญชีที่ล็อกอินสำเร็จ */
export async function login(username: string, password: string): Promise<Account | null> {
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
export async function me(): Promise<Account | null> {
  if (env.useMock) return (await mock()).me()
  // TODO: GET /auth/me
  return null
}
