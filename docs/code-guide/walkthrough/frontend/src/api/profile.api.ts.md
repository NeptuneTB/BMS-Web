# `frontend/src/api/profile.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/profile.api.ts`](../../../../../../frontend/src/api/profile.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันของหน้า My Account (ข้อมูลของตัวเอง) — รูปแบบเดียวกับ auth.api.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (16 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 17**

```ts
import type { User } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้

**บรรทัด 18**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 20–21**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 23–28**

```ts
/** โปรไฟล์ตัวเอง */
export async function getProfile(): Promise<User | null> {
  if (env.useMock) return (await mock()).getProfile()
  // TODO: GET /profile
  return null
}
```

getProfile — ดูข้อมูลตัวเอง: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต (GET /profile) / คืน null

**บรรทัด 30**

```ts
/** Edit profile */
```

คอมเมนต์

**บรรทัด 31**

```ts
export async function updateProfile(data: Partial<Pick<User, 'firstName' | 'lastName' | 'empId' | 'jobTitle'>>): Promise<void> {
```

updateProfile — แก้ข้อมูลตัวเอง แก้ได้แค่ 4 ช่อง: ชื่อ นามสกุล รหัสพนักงาน ตำแหน่ง (Pick = เลือกเฉพาะช่องเหล่านี้)

**บรรทัด 32–34**

```ts
  if (env.useMock) return (await mock()).updateProfile(data)
  // TODO: PATCH /profile
}
```

ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / ปิดฟังก์ชัน

**บรรทัด 36–40**

```ts
/** อัปโหลดรูปโปรไฟล์ */
export async function uploadAvatar(file: Blob): Promise<void> {
  if (env.useMock) return (await mock()).uploadAvatar(file)
  // TODO: POST /profile/avatar
}
```

uploadAvatar — อัปโหลดรูปโปรไฟล์ (Blob = ข้อมูลไฟล์): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 42–46**

```ts
/** Change password */
export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).changePassword(oldPassword, newPassword)
  // TODO: POST /profile/password
}
```

changePassword — เปลี่ยนรหัสผ่าน ต้องส่งรหัสเดิมและรหัสใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
