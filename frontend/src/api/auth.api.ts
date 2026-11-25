import type { User } from '../types/user'
import { env } from '../config/env'
import { mock } from './mock'
import { get, HttpError, post } from './client'

/** เข้าสู่ระบบ — คืนบัญชีที่ล็อกอินสำเร็จ */
export async function login(username: string, password: string): Promise<User | null> {
  if (env.useMock) return (await mock()).login(username, password)
  try {
    return await post<User>('/auth/login', { username, password })
  } catch (e) {
    if (e instanceof HttpError && e.status === 401) return null // Username / Password ไม่ถูกต้อง
    throw e // ถูกระงับ / ถูกล็อกชั่วคราว ฯลฯ — แสดงข้อความจาก backend
  }
}

/** ออกจากระบบ */
export async function logout(): Promise<void> {
  if (env.useMock) return (await mock()).logout()
  await post('/auth/logout')
}

/** บัญชีที่ล็อกอินอยู่ (null = ยังไม่ล็อกอิน) */
export async function me(): Promise<User | null> {
  if (env.useMock) return (await mock()).me()
  try {
    return await get<User | null>('/auth/me')
  } catch {
    return null
  }
}
