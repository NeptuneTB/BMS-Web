# `frontend/src/constants/manage.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/constants/`](README.md) · ไฟล์จริง: [`frontend/src/constants/manage.ts`](../../../../../frontend/src/constants/manage.ts)

## ไฟล์นี้ทำอะไร

ข้อมูลของหน้าจัดการบัญชีแต่ละกลุ่ม และชื่อบทบาทสำหรับแสดงผล

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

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
import type { ManageKind, Role } from '../types/user'
```

ดึงนิยามกลุ่มหน้าจัดการบัญชีและบทบาท

**บรรทัด 3**

```ts
/** หน้าจัดการบัญชีแต่ละกลุ่ม: ชื่อหน้า / ชื่อเรียก / บทบาทที่อยู่ในกลุ่ม */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const MANAGE: Record<ManageKind, { title: string; singular: string; roles: Role[] }> = {
```

สร้างรายการ MANAGE — กลุ่มละ: title (ชื่อหน้า), singular (ชื่อเรียกบัญชี 1 บัญชี), roles (บทบาทในกลุ่ม)

**บรรทัด 5**

```ts
  technician: { title: 'จัดการบัญชีช่าง', singular: 'Technician', roles: ['TECHNICIAN'] },
```

กลุ่มช่าง: หน้า "จัดการบัญชีช่าง" มีเฉพาะบทบาท TECHNICIAN

**บรรทัด 6**

```ts
  viewer: { title: 'จัดการบัญชีผู้ใช้ทั่วไป', singular: 'Viewer', roles: ['VIEWER'] },
```

กลุ่มผู้ใช้ทั่วไป: หน้า "จัดการบัญชีผู้ใช้ทั่วไป" มีเฉพาะบทบาท VIEWER

**บรรทัด 7**

```ts
  admin: { title: 'จัดการบัญชี Admin', singular: 'Admin', roles: ['SUPER_ADMIN', 'ADMIN'] },
```

กลุ่ม Admin: หน้า "จัดการบัญชี Admin" มีทั้ง SUPER_ADMIN และ ADMIN

**บรรทัด 8**

```ts
}
```

ปิดรายการ

**บรรทัด 10**

```ts
/** ชื่อบทบาทแบบสั้น */
```

คอมเมนต์

**บรรทัด 11**

```ts
export const ROLE_NAME: Record<Role, string> = {
```

สร้างรายการ ROLE_NAME — ชื่อบทบาทแบบสั้นสำหรับแสดงในตารางและแผง

**บรรทัด 12–15**

```ts
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  TECHNICIAN: 'Technician',
  VIEWER: 'Viewer',
```

ชื่อแสดงของแต่ละบทบาท

**บรรทัด 16**

```ts
}
```

ปิดรายการ

**บรรทัด 18**

```ts
/** Super Admin หรือ Admin */
```

คอมเมนต์

**บรรทัด 19**

```ts
export const isAdminRole = (r?: Role) => r === 'SUPER_ADMIN' || r === 'ADMIN'
```

ฟังก์ชัน isAdminRole: ตอบ true ถ้าบทบาทเป็น Super Admin หรือ Admin
