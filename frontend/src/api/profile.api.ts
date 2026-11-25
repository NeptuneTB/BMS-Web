import type { User } from '../types/user'
import { env } from '../config/env'
import { mock } from './mock'
import { get, patch, post, upload } from './client'

/** โปรไฟล์ตัวเอง */
export async function getProfile(): Promise<User | null> {
  if (env.useMock) return (await mock()).getProfile()
  return get<User>('/profile')
}

/** Edit profile */
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
  if (env.useMock) return (await mock()).updateProfile(data)
  await patch('/profile', data)
}

/** อัปโหลดรูปโปรไฟล์ */
export async function uploadAvatar(file: Blob): Promise<void> {
  if (env.useMock) return (await mock()).uploadAvatar(file)
  await upload('/profile/avatar', file, 'avatar.jpg')
}

/** Change password */
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).changePassword(oldPassword, newPassword)
  await post('/profile/password', { oldPassword, newPassword })
}
