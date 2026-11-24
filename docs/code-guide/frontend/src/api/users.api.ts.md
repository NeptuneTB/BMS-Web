# `frontend/src/api/users.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/users.api.ts`](../../../../../frontend/src/api/users.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันจัดการบัญชีผู้ใช้ (ใช้ในหน้าจัดการบัญชี) — ทุกฟังก์ชันใช้รูปแบบเดียวกับ auth.api.ts
ตรงกับโมดูล users ของ backend (backend/src/modules/users/)

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** บัญชีผู้ใช้ (backend: โมดูล users — เดิม accounts) */
```

คอมเมนต์บอกว่าไฟล์นี้คู่กับโมดูล users ของ backend

**บรรทัด 2**

```ts
import type { User, Role } from '../types/user'
```

ดึงชนิดข้อมูลผู้ใช้และบทบาท

**บรรทัด 3**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 5–6**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อสำหรับโหลด backend ปลอม (ดูคำอธิบายใน auth.api.ts)

**บรรทัด 8**

```ts
/** ข้อมูลตอนเพิ่มบัญชี */
```

คอมเมนต์

**บรรทัด 9–11**

```ts
export type UserInput = Pick<User, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
  password: string
}
```

UserInput = ข้อมูลที่ต้องกรอกตอนเพิ่มบัญชี: หยิบช่อง role, ชื่อ, นามสกุล, รหัสพนักงาน, ตำแหน่ง, บริษัท, username จากข้อมูลผู้ใช้ และเพิ่มช่อง password

**บรรทัด 13**

```ts
/** รายการบัญชี (กรองตามบทบาท — ไม่ส่ง = ทั้งหมด) */
```

คอมเมนต์

**บรรทัด 14**

```ts
export async function listUsers(roles?: Role[]): Promise<User[]> {
```

listUsers รับรายการบทบาท (เช่น ['TECHNICIAN']) เพื่อกรอง ถ้าไม่ส่ง = เอาทุกคน

**บรรทัด 15**

```ts
  if (env.useMock) return (await mock()).listUsers(roles)
```

ใช้ข้อมูลจำลองถ้าเปิดไว้

**บรรทัด 16**

```ts
  // TODO: GET /users?role=
```

ที่อยู่ API จริงในอนาคต

**บรรทัด 17**

```ts
  return []
```

ยังไม่มี backend จริง คืนรายการว่าง

**บรรทัด 18**

```ts
}
```

ปิดฟังก์ชัน

**บรรทัด 20–25**

```ts
/** ดูบัญชี */
export async function getUser(id: string): Promise<User | null> {
  if (env.useMock) return (await mock()).getUser(id)
  // TODO: GET /users/:id
  return null
}
```

getUser — ดูบัญชี 1 คนตามรหัส (id): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 27–32**

```ts
/** เพิ่มบัญชี — คืน id ของบัญชีใหม่ */
export async function createUser(data: UserInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createUser(data)
  // TODO: POST /users
  return null
}
```

createUser — เพิ่มบัญชีใหม่ คืนรหัสของบัญชีใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 34–38**

```ts
/** แก้ไขบัญชี */
export async function updateUser(id: string, data: Partial<User>): Promise<void> {
  if (env.useMock) return (await mock()).updateUser(id, data)
  // TODO: PATCH /users/:id
}
```

updateUser — แก้บัญชี (ส่งเฉพาะช่องที่เปลี่ยน: Partial = บางส่วน): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 40–44**

```ts
/** ระงับบัญชี */
export async function suspendUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).suspendUser(id)
  // TODO: POST /users/:id/suspend
}
```

suspendUser — ระงับบัญชี (ล็อกอินไม่ได้): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 46–50**

```ts
/** เปิดใช้งานบัญชี */
export async function activateUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).activateUser(id)
  // TODO: POST /users/:id/activate
}
```

activateUser — เปิดใช้งานบัญชีที่ระงับไว้: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 52–56**

```ts
/** รีเซ็ตรหัสผ่าน */
export async function resetPassword(id: string, newPassword: string): Promise<void> {
  if (env.useMock) return (await mock()).resetPassword(id, newPassword)
  // TODO: POST /users/:id/reset-password
}
```

resetPassword — ตั้งรหัสผ่านใหม่ให้บัญชี: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 58–62**

```ts
/** ลบบัญชี */
export async function deleteUser(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteUser(id)
  // TODO: DELETE /users/:id
}
```

deleteUser — ลบบัญชี: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
