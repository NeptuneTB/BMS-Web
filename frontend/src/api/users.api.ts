/** บัญชีผู้ใช้ (backend: โมดูล users — เดิม accounts) */
import type { User, Role } from '../types/user'
import { env } from '../config/env'
import { mock } from './mock'
import { del, get, patch, post } from './client'

/** ข้อมูลตอนเพิ่มบัญชี */
export type UserInput = Pick<User, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
  password: string
}

/** รายการบัญชี (กรองตามบทบาท — ไม่ส่ง = ทั้งหมด) */
export async function listUsers(roles?: Role[]): Promise<User[]> {
  if (env.useMock) return (await mock()).listUsers(roles)
  return get<User[]>('/users', { roles: roles?.join(',') })
}

/** ดูบัญชี */
export async function getUser(id: string): Promise<User | null> {
  if (env.useMock) return (await mock()).getUser(id)
  return get<User>(`/users/${id}`)
}

/** เพิ่มบัญชี — คืน id ของบัญชีใหม่ */
export async function createUser(data: UserInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createUser(data)
  return (await post<{ id: string }>('/users', data)).id
}

/** แก้ไขบัญชี */
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
  if (env.useMock) return (await mock()).updateUser(id, data)
  await patch(`/users/${id}`, data)
}

/** ระงับบัญชี */
export async function suspendUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).suspendUser(id)
  await post(`/users/${id}/suspend`)
}

/** เปิดใช้งานบัญชี */
export async function activateUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).activateUser(id)
  await post(`/users/${id}/activate`)
}

/** รีเซ็ตรหัสผ่าน */
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).resetPassword(id, newPassword)
  await post(`/users/${id}/reset-password`, { newPassword })
}

/** ลบบัญชี */
export async function deleteUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteUser(id)
  await del(`/users/${id}`)
}
