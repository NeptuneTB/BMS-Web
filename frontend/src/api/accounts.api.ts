import type { Account, Role } from '../types/account'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** ข้อมูลตอนเพิ่มบัญชี */
export type AccountInput = Pick<Account, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
  password: string
  level?: 1 | 2
}

/** รายการบัญชีตามบทบาท */
export async function listAccounts(role?: Role): Promise<Account[]> {
  if (env.useMock) return (await mock()).listAccounts(role)
  // TODO: GET /accounts?role=
  return []
}

/** ดูบัญชี */
export async function getAccount(id: string): Promise<Account | null> {
  if (env.useMock) return (await mock()).getAccount(id)
  // TODO: GET /accounts/:id
  return null
}

/** เพิ่มบัญชี — คืน id ของบัญชีใหม่ */
export async function createAccount(data: AccountInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createAccount(data)
  // TODO: POST /accounts
  return null
}

/** แก้ไขบัญชี */
export async function updateAccount(id: string, data: Partial<Account>): Promise<void> {
  if (env.useMock) return (await mock()).updateAccount(id, data)
  // TODO: PATCH /accounts/:id
}

/** ระงับบัญชี */
export async function suspendAccount(id: string): Promise<void> {
  if (env.useMock) return (await mock()).suspendAccount(id)
  // TODO: POST /accounts/:id/suspend
}

/** เปิดใช้งานบัญชี */
export async function activateAccount(id: string): Promise<void> {
  if (env.useMock) return (await mock()).activateAccount(id)
  // TODO: POST /accounts/:id/activate
}

/** รีเซ็ตรหัสผ่าน */
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).resetPassword(id, newPassword)
  // TODO: POST /accounts/:id/reset-password
}

/** ลบบัญชี */
export async function deleteAccount(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteAccount(id)
  // TODO: DELETE /accounts/:id
}
