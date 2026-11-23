/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันของหน้า My Account: ดู/แก้ข้อมูลตัวเอง เปลี่ยนรูปโปรไฟล์ เปลี่ยนรหัสผ่าน
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - mocks/handlers.ts
 *   - types/user.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - pages/my-account/ChangePasswordForm.tsx
 *   - pages/my-account/EditProfileForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
import type { User } from '../types/user'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** โปรไฟล์ตัวเอง */
export async function getProfile(): Promise<User | null> {
  if (env.useMock) return (await mock()).getProfile()
  // TODO: GET /profile
  return null
}

/** Edit profile */
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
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
