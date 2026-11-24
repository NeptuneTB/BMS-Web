/** บัญชีผู้ใช้ (backend: โมดูล users — เดิม accounts) */
import type { User, Role } from '../types/user'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** ข้อมูลตอนเพิ่มบัญชี */
export type UserInput = Pick<User, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
  password: string
}

/** รายการบัญชี (กรองตามบทบาท — ไม่ส่ง = ทั้งหมด) */
export async function listUsers(roles?: Role[]): Promise<User[]> {
  if (env.useMock) return (await mock()).listUsers(roles)
  // TODO: GET /users?role=
  return []
}

/** ดูบัญชี */
export async function getUser(id: string): Promise<User | null> {
  if (env.useMock) return (await mock()).getUser(id)
  // TODO: GET /users/:id
  return null
}

/** เพิ่มบัญชี — คืน id ของบัญชีใหม่ */
export async function createUser(data: UserInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createUser(data)
  // TODO: POST /users
  return null
}

/** แก้ไขบัญชี */
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
  if (env.useMock) return (await mock()).updateUser(id, data)
  // TODO: PATCH /users/:id
}

/** ระงับบัญชี */
export async function suspendUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).suspendUser(id)
  // TODO: POST /users/:id/suspend
}

/** เปิดใช้งานบัญชี */
export async function activateUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).activateUser(id)
  // TODO: POST /users/:id/activate
}

/** รีเซ็ตรหัสผ่าน */
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).resetPassword(id, newPassword)
  // TODO: POST /users/:id/reset-password
}

/** ลบบัญชี */
export async function deleteUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteUser(id)
  // TODO: DELETE /users/:id
}
