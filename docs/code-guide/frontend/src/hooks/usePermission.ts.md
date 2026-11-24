# `frontend/src/hooks/usePermission.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/hooks/`](README.md) · ไฟล์จริง: [`frontend/src/hooks/usePermission.ts`](../../../../../frontend/src/hooks/usePermission.ts)

## ไฟล์นี้ทำอะไร

ตารางสิทธิ์ตามบทบาท — ตอบคำถามว่าผู้ใช้ที่ล็อกอินอยู่ทำสิ่งต่าง ๆ ได้ไหม ใช้ซ่อน/แสดงปุ่มและเมนู
เป็นแค่การซ่อนเพื่อความสะดวก backend ต้องตรวจสิทธิ์ซ้ำเสมอ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/hooks/useAuth.ts`](useAuth.ts.md)
- [`frontend/src/types/user.ts`](../types/user.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/ProtectedRoute.tsx`](../app/router/ProtectedRoute.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/Sidebar.tsx`](../components/layout/Sidebar.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (ดูว่าเปิดบังคับล็อกอินไหม)

**บรรทัด 2**

```ts
import type { Role } from '../types/user'
```

ดึงชนิดข้อมูลบทบาท (SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER)

**บรรทัด 3**

```ts
import { useAuth } from './useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 5**

```ts
/** ตารางสิทธิ์ตามบทบาท (Perm ใน mockup) — ซ่อนปุ่มเพื่อ UX เท่านั้น backend ต้องตรวจซ้ำ */
```

คอมเมนต์

**บรรทัด 6**

```ts
export function usePermission() {
```

ประกาศฟังก์ชัน usePermission

**บรรทัด 7**

```ts
  const { user: u } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ตั้งชื่อย่อว่า u)

**บรรทัด 8**

```ts
  // ช่วงยังไม่เปิดระบบล็อกอิน (VITE_AUTH_ENABLED=false) ให้เห็นทุกเมนู/ทุกปุ่ม
```

คอมเมนต์อธิบายบรรทัดถัดไป

**บรรทัด 9**

```ts
  const all = !env.authEnabled
```

all = "อนุญาตทุกอย่าง" — จริงเมื่อไม่ได้เปิดบังคับล็อกอิน (ช่วงพัฒนา ให้เห็นทุกปุ่ม)

**บรรทัด 10**

```ts
  const is = (...roles: Role[]) => all || (!!u && roles.includes(u.role))
```

ฟังก์ชันย่อ is(...): ตอบ "ได้" ถ้าอนุญาตทุกอย่าง หรือมีผู้ใช้ล็อกอินอยู่และบทบาทของเขาอยู่ในรายการที่ระบุ

**บรรทัด 11**

```ts
  return {
```

เริ่มส่งคืนรายการสิทธิ์

**บรรทัด 12–13**

```ts
    /** Technician + Admin + Super Admin แก้ไขได้ */
    canEdit: () => is('TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'),
```

แก้ไขข้อมูลได้: Technician, Admin, Super Admin

**บรรทัด 14–15**

```ts
    /** Admin + Super Admin ลบได้ */
    canDelete: () => is('ADMIN', 'SUPER_ADMIN'),
```

ลบได้: Admin, Super Admin

**บรรทัด 16–17**

```ts
    /** Admin + Super Admin เห็น My Request */
    canMyRequest: () => is( 'ADMIN', 'SUPER_ADMIN'),
```

เห็นเมนู My Request (แจ้งงาน): เฉพาะ Admin และ Super Admin — Viewer ไม่มี

**บรรทัด 18–19**

```ts
    /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
    canManageStaff: () => is('ADMIN', 'SUPER_ADMIN'),
```

จัดการบัญชีช่างและผู้ใช้ทั่วไปได้: Admin, Super Admin

**บรรทัด 20–21**

```ts
    /** Super Admin จัดการบัญชี Admin */
    canManageAdmins: () => is('SUPER_ADMIN'),
```

จัดการบัญชี Admin ได้: Super Admin เท่านั้น

**บรรทัด 22–23**

```ts
    /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
    canApprove: () => is('ADMIN', 'SUPER_ADMIN'),
```

อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิดงานซ่อมได้: Admin, Super Admin

**บรรทัด 24–25**

```ts
  }
}
```

ปิดรายการและปิดฟังก์ชัน

**บรรทัด 27**

```ts
export type PermissionKey = keyof ReturnType<typeof usePermission>
```

สร้างชนิดข้อมูล PermissionKey = ชื่อสิทธิ์ที่มีในรายการ (canEdit, canDelete, ...) ให้ไฟล์อื่นใช้ระบุสิทธิ์โดยไม่พิมพ์ผิด
