# `frontend/src/hooks/usePermission.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/hooks/usePermission.ts`](../../../../../../frontend/src/hooks/usePermission.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ตารางสิทธิ์ตามบทบาท — ตอบคำถามว่าผู้ใช้ที่ล็อกอินอยู่ทำสิ่งต่าง ๆ ได้ไหม ใช้ซ่อน/แสดงปุ่มและเมนู
เป็นแค่การซ่อนเพื่อความสะดวก backend ต้องตรวจสิทธิ์ซ้ำเสมอ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (20 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 21**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง (ดูว่าเปิดบังคับล็อกอินไหม)

**บรรทัด 22**

```ts
import type { Role } from '../types/user'
```

ดึงชนิดข้อมูลบทบาท (SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER)

**บรรทัด 23**

```ts
import { useAuth } from './useAuth'
```

ดึงทางลัดถามว่าใครล็อกอินอยู่

**บรรทัด 25**

```ts
/** ตารางสิทธิ์ตามบทบาท (Perm ใน mockup) — ซ่อนปุ่มเพื่อ UX เท่านั้น backend ต้องตรวจซ้ำ */
```

คอมเมนต์

**บรรทัด 26**

```ts
export function usePermission() {
```

ประกาศฟังก์ชัน usePermission

**บรรทัด 27**

```ts
  const { user: u } = useAuth()
```

หยิบผู้ใช้ที่ล็อกอินอยู่ (ตั้งชื่อย่อว่า u)

**บรรทัด 28**

```ts
  // ช่วงยังไม่เปิดระบบล็อกอิน (VITE_AUTH_ENABLED=false) ให้เห็นทุกเมนู/ทุกปุ่ม
```

คอมเมนต์อธิบายบรรทัดถัดไป

**บรรทัด 29**

```ts
  const all = !env.authEnabled
```

all = "อนุญาตทุกอย่าง" — จริงเมื่อไม่ได้เปิดบังคับล็อกอิน (ช่วงพัฒนา ให้เห็นทุกปุ่ม)

**บรรทัด 30**

```ts
  const is = (...roles: Role[]) => all || (!!u && roles.includes(u.role))
```

ฟังก์ชันย่อ is(...): ตอบ "ได้" ถ้าอนุญาตทุกอย่าง หรือมีผู้ใช้ล็อกอินอยู่และบทบาทของเขาอยู่ในรายการที่ระบุ

**บรรทัด 31**

```ts
  return {
```

เริ่มส่งคืนรายการสิทธิ์

**บรรทัด 32–33**

```ts
    /** Technician + Admin + Super Admin แก้ไขได้ */
    canEdit: () => is('TECHNICIAN', 'ADMIN', 'SUPER_ADMIN'),
```

แก้ไขข้อมูลได้: Technician, Admin, Super Admin

**บรรทัด 34–35**

```ts
    /** Admin + Super Admin ลบได้ */
    canDelete: () => is('ADMIN', 'SUPER_ADMIN'),
```

ลบได้: Admin, Super Admin

**บรรทัด 36–37**

```ts
    /** Viewer + Admin + Super Admin เห็น My Request */
    canMyRequest: () => is('VIEWER', 'ADMIN', 'SUPER_ADMIN'),
```

เห็นเมนู My Request: Viewer, Admin, Super Admin

**บรรทัด 38–39**

```ts
    /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
    canManageStaff: () => is('ADMIN', 'SUPER_ADMIN'),
```

จัดการบัญชีช่างและผู้ใช้ทั่วไปได้: Admin, Super Admin

**บรรทัด 40–41**

```ts
    /** Super Admin จัดการบัญชี Admin */
    canManageAdmins: () => is('SUPER_ADMIN'),
```

จัดการบัญชี Admin ได้: Super Admin เท่านั้น

**บรรทัด 42–43**

```ts
    /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
    canApprove: () => is('ADMIN', 'SUPER_ADMIN'),
```

อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิดงานซ่อมได้: Admin, Super Admin

**บรรทัด 44–45**

```ts
  }
}
```

ปิดรายการและปิดฟังก์ชัน

**บรรทัด 47**

```ts
export type PermissionKey = keyof ReturnType<typeof usePermission>
```

สร้างชนิดข้อมูล PermissionKey = ชื่อสิทธิ์ที่มีในรายการ (canEdit, canDelete, ...) ให้ไฟล์อื่นใช้ระบุสิทธิ์โดยไม่พิมพ์ผิด
