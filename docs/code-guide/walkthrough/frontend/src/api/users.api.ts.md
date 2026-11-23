# `frontend/src/api/users.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/users.api.ts`](../../../../../../frontend/src/api/users.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันจัดการบัญชีผู้ใช้ (ใช้ในหน้าจัดการบัญชี) — ทุกฟังก์ชันใช้รูปแบบเดียวกับ auth.api.ts
ตรงกับโมดูล users ของ backend (backend/src/modules/users/)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (19 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 20**

```ts
/** บัญชีผู้ใช้ (backend: โมดูล users — เดิม accounts) */
```

คอมเมนต์บอกว่าไฟล์นี้คู่กับโมดูล users ของ backend

**บรรทัด 21**

```ts
import type { User, Role } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้และบทบาท

**บรรทัด 22**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 24–25**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อสำหรับโหลด backend ปลอม (ดูคำอธิบายใน auth.api.ts)

**บรรทัด 27**

```ts
/** ข้อมูลตอนเพิ่มบัญชี */
```

คอมเมนต์

**บรรทัด 28–30**

```ts
export type UserInput = Pick<User, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
  password: string
}
```

UserInput = ข้อมูลที่ต้องกรอกตอนเพิ่มบัญชี: หยิบช่อง role, ชื่อ, นามสกุล, รหัสพนักงาน, ตำแหน่ง, บริษัท, username จากข้อมูลผู้ใช้ และเพิ่มช่อง password

**บรรทัด 32**

```ts
/** รายการบัญชี (กรองตามบทบาท — ไม่ส่ง = ทั้งหมด) */
```

คอมเมนต์

**บรรทัด 33**

```ts
export async function listUsers(roles?: Role[]): Promise<User[]> {
```

listUsers รับรายการบทบาท (เช่น ['TECHNICIAN']) เพื่อกรอง ถ้าไม่ส่ง = เอาทุกคน

**บรรทัด 34**

```ts
  if (env.useMock) return (await mock()).listUsers(roles)
```

ใช้ข้อมูลจำลองถ้าเปิดไว้

**บรรทัด 35**

```ts
  // TODO: GET /users?role=
```

ที่อยู่ API จริงในอนาคต

**บรรทัด 36**

```ts
  return []
```

ยังไม่มี backend จริง คืนรายการว่าง

**บรรทัด 37**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 39–44**

```ts
/** ดูบัญชี */
export async function getUser(id: string): Promise<User | null> {
  if (env.useMock) return (await mock()).getUser(id)
  // TODO: GET /users/:id
  return null
}
```

getUser — ดูบัญชี 1 คนตามรหัส (id): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 46–51**

```ts
/** เพิ่มบัญชี — คืน id ของบัญชีใหม่ */
export async function createUser(data: UserInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createUser(data)
  // TODO: POST /users
  return null
}
```

createUser — เพิ่มบัญชีใหม่ คืนรหัสของบัญชีใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 53–57**

```ts
/** แก้ไขบัญชี */
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
  if (env.useMock) return (await mock()).updateUser(id, data)
  // TODO: PATCH /users/:id
}
```

updateUser — แก้บัญชี (ส่งเฉพาะช่องที่เปลี่ยน: Partial = บางส่วน): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 59–63**

```ts
/** ระงับบัญชี */
export async function suspendUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).suspendUser(id)
  // TODO: POST /users/:id/suspend
}
```

suspendUser — ระงับบัญชี (ล็อกอินไม่ได้): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 65–69**

```ts
/** เปิดใช้งานบัญชี */
export async function activateUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).activateUser(id)
  // TODO: POST /users/:id/activate
}
```

activateUser — เปิดใช้งานบัญชีที่ระงับไว้: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 71–75**

```ts
/** รีเซ็ตรหัสผ่าน */
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).resetPassword(id, newPassword)
  // TODO: POST /users/:id/reset-password
}
```

resetPassword — ตั้งรหัสผ่านใหม่ให้บัญชี: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 77–81**

```ts
/** ลบบัญชี */
export async function deleteUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteUser(id)
  // TODO: DELETE /users/:id
}
```

deleteUser — ลบบัญชี: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
