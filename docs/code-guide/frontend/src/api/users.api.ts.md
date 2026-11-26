# `frontend/src/api/users.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/users.api.ts`](../../../../../frontend/src/api/users.api.ts) · 58 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API จัดการบัญชี: รายการ ดู เพิ่ม แก้ ระงับ / เปิดใช้ รีเซ็ตรหัสผ่าน ลบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/user.ts`](../types/user.ts.md) — `User`, `Role`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `del`, `get`, `patch`, `post`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `UserInput`

ชนิดข้อมูล (type) · export · [บรรทัด 7](../../../../../frontend/src/api/users.api.ts#L7)

```ts
export type UserInput = Pick<User, 'role' | 'firstName' | 'lastName' | 'empId' | 'jobTitle' | 'company' | 'username'> & {
```

ข้อมูลตอนเพิ่มบัญชี

### `listUsers`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../frontend/src/api/users.api.ts#L12)

```ts
export async function listUsers(roles?: Role[]): Promise<User[]>
```

รายการบัญชี (กรองตามบทบาท — ไม่ส่ง = ทั้งหมด)

### `getUser`

ฟังก์ชัน · export · [บรรทัด 18](../../../../../frontend/src/api/users.api.ts#L18)

```ts
export async function getUser(id: string): Promise<User | null>
```

ดูบัญชี

### `createUser`

ฟังก์ชัน · export · [บรรทัด 24](../../../../../frontend/src/api/users.api.ts#L24)

```ts
export async function createUser(data: UserInput): Promise<string | null>
```

เพิ่มบัญชี — คืน id ของบัญชีใหม่

### `updateUser`

ฟังก์ชัน · export · [บรรทัด 30](../../../../../frontend/src/api/users.api.ts#L30)

```ts
export async function updateUser(id: string, data: Partial<User>): Promise<void>
```

แก้ไขบัญชี

### `suspendUser`

ฟังก์ชัน · export · [บรรทัด 36](../../../../../frontend/src/api/users.api.ts#L36)

```ts
export async function suspendUser(id: string): Promise<void>
```

ระงับบัญชี

### `activateUser`

ฟังก์ชัน · export · [บรรทัด 42](../../../../../frontend/src/api/users.api.ts#L42)

```ts
export async function activateUser(id: string): Promise<void>
```

เปิดใช้งานบัญชี

### `resetPassword`

ฟังก์ชัน · export · [บรรทัด 48](../../../../../frontend/src/api/users.api.ts#L48)

```ts
export async function resetPassword(id: string, newPassword: string): Promise<void>
```

รีเซ็ตรหัสผ่าน

### `deleteUser`

ฟังก์ชัน · export · [บรรทัด 54](../../../../../frontend/src/api/users.api.ts#L54)

```ts
export async function deleteUser(id: string): Promise<void>
```

ลบบัญชี
