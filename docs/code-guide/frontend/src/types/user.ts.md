# `frontend/src/types/user.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/user.ts`](../../../../../frontend/src/types/user.ts)

## ไฟล์นี้ทำอะไร

นิยามบัญชีผู้ใช้และบทบาท (ตรงกับ backend)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/auth.api.ts`](../api/auth.api.ts.md)
- [`frontend/src/api/profile.api.ts`](../api/profile.api.ts.md)
- [`frontend/src/api/users.api.ts`](../api/users.api.ts.md)
- [`frontend/src/constants/manage.ts`](../constants/manage.ts.md)
- [`frontend/src/context/AuthContext.tsx`](../context/AuthContext.tsx.md)
- [`frontend/src/context/auth-context.ts`](../context/auth-context.ts.md)
- [`frontend/src/hooks/usePermission.ts`](../hooks/usePermission.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/manage/AccountForm.tsx`](../pages/manage/AccountForm.tsx.md)
- [`frontend/src/pages/manage/ManageAccountsPage.tsx`](../pages/manage/ManageAccountsPage.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/utils/labels.ts`](../utils/labels.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** บทบาทผู้ใช้ (ตรงกับ enum Role ของ backend — ADR-0002) */
```

คอมเมนต์: บทบาทต้องตรงกับ backend

**บรรทัด 2**

```ts
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TECHNICIAN' | 'VIEWER'
```

บทบาทมีได้ 4 แบบเท่านั้น: SUPER_ADMIN, ADMIN, TECHNICIAN (ช่าง), VIEWER (ผู้ใช้ทั่วไป ดูอย่างเดียว)

**บรรทัด 4**

```ts
/** กลุ่มบัญชีในหน้าจัดการบัญชี: admin = Super Admin + Admin */
```

คอมเมนต์

**บรรทัด 5**

```ts
export type ManageKind = 'admin' | 'technician' | 'viewer'
```

กลุ่มของหน้าจัดการบัญชี 3 หน้า: admin (รวม Super Admin กับ Admin), technician, viewer

**บรรทัด 7**

```ts
/** บัญชีผู้ใช้ */
```

คอมเมนต์

**บรรทัด 8**

```ts
export interface User {
```

เริ่มนิยามบัญชีผู้ใช้ 1 คน

**บรรทัด 9**

```ts
  id: string
```

id — รหัสประจำบัญชี (เช่น A001)

**บรรทัด 10**

```ts
  username: string
```

username — ชื่อที่ใช้ล็อกอิน

**บรรทัด 11**

```ts
  role: Role
```

role — บทบาท (1 ใน 4 แบบข้างบน)

**บรรทัด 12–13**

```ts
  firstName: string
  lastName: string
```

ชื่อ และนามสกุล

**บรรทัด 14**

```ts
  empId: string
```

รหัสพนักงาน

**บรรทัด 15**

```ts
  jobTitle: string
```

ตำแหน่งงาน

**บรรทัด 16**

```ts
  company: string
```

บริษัท

**บรรทัด 17**

```ts
  avatar: string
```

รูปโปรไฟล์ (เก็บเป็นข้อความรูป หรือว่างถ้าไม่มี)

**บรรทัด 18**

```ts
  active: boolean
```

active — บัญชีใช้งานได้ไหม (false = ถูกระงับ)

**บรรทัด 19**

```ts
}
```

ปิดนิยาม
