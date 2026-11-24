# `frontend/src/api/profile.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/profile.api.ts`](../../../../../frontend/src/api/profile.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันของหน้า My Account (ข้อมูลของตัวเอง) — รูปแบบเดียวกับ auth.api.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/my-account/ChangePasswordForm.tsx`](../pages/my-account/ChangePasswordForm.tsx.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้

**บรรทัด 2**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 4–5**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 7–12**

```ts
/** โปรไฟล์ตัวเอง */
export async function getProfile(): Promise<User | null> {
  if (env.useMock) return (await mock()).getProfile()
  // TODO: GET /profile
  return null
}
```

getProfile — ดูข้อมูลตัวเอง: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต (GET /profile) / คืน null

**บรรทัด 14**

```ts
/** Edit profile */
```

คอมเมนต์

**บรรทัด 15**

```ts
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
```

updateProfile — แก้ข้อมูลตัวเอง แก้ได้แค่ 4 ช่อง: ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง (Pick = เลือกเฉพาะช่องเหล่านี้)

**บรรทัด 16–18**

```ts
  if (env.useMock) return (await mock()).updateProfile(data)
  // TODO: PATCH /profile
}
```

ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / ปิดฟังก์ชัน

**บรรทัด 20–24**

```ts
/** อัปโหลดรูปโปรไฟล์ */
export async function uploadAvatar(file: Blob): Promise<void> {
  if (env.useMock) return (await mock()).uploadAvatar(file)
  // TODO: POST /profile/avatar
}
```

uploadAvatar — อัปโหลดรูปโปรไฟล์ (Blob = ข้อมูลไฟล์): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 26–30**

```ts
/** Change password */
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).changePassword(oldPassword, newPassword)
  // TODO: POST /profile/password
}
```

changePassword — เปลี่ยนรหัสผ่าน ต้องส่งรหัสเดิมและรหัสใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
