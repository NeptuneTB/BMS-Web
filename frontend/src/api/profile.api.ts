import type { Account } from '../types/account'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** โปรไฟล์ตัวเอง */
export async function getProfile(): Promise<Account | null> {
  if (env.useMock) return (await mock()).getProfile()
  // TODO: GET /profile
  return null
}

/** Edit profile */
export async function updateProfile(data: Partial<Pick<Account, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
  if (env.useMock) return (await mock()).updateProfile(data)
  // TODO: PATCH /profile
}

/** อัปโหลดรูปโปรไฟล์ */
export async function uploadAvatar(file: Blob): Promise<void> {
  if (env.useMock) return (await mock()).uploadAvatar(file)
  // TODO: POST /profile/avatar
}

/** Change password */
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).changePassword(oldPassword, newPassword)
  // TODO: POST /profile/password
}
