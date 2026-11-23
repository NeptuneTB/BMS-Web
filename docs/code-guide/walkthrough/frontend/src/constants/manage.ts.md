# `frontend/src/constants/manage.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/constants/manage.ts`](../../../../../../frontend/src/constants/manage.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ข้อมูลของหน้าจัดการบัญชีแต่ละกลุ่ม และชื่อบทบาทสำหรับแสดงผล

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import type { ManageKind, Role } from '../types/user'
```

ดึงนิยามกลุ่มหน้าจัดการบัญชีและบทบาท

**บรรทัด 18**

```ts
/** หน้าจัดการบัญชีแต่ละกลุ่ม: ชื่อหน้า / ชื่อเรียก / บทบาทที่อยู่ในกลุ่ม */
```

คอมเมนต์

**บรรทัด 19**

```ts
export const MANAGE: Record<ManageKind, { title: string; singular: string; roles: Role[] }> = {
```

สร้างรายการ MANAGE — กลุ่มละ: title (ชื่อหน้า), singular (ชื่อเรียกบัญชี 1 บัญชี), roles (บทบาทในกลุ่ม)

**บรรทัด 20**

```ts
  technician: { title: 'จัดการบัญชีช่าง', singular: 'Technician', roles: ['TECHNICIAN'] },
```

กลุ่มช่าง: หน้า "จัดการบัญชีช่าง" มีเฉพาะบทบาท TECHNICIAN

**บรรทัด 21**

```ts
  viewer: { title: 'จัดการบัญชีผู้ใช้ทั่วไป', singular: 'Viewer', roles: ['VIEWER'] },
```

กลุ่มผู้ใช้ทั่วไป: หน้า "จัดการบัญชีผู้ใช้ทั่วไป" มีเฉพาะบทบาท VIEWER

**บรรทัด 22**

```ts
  admin: { title: 'จัดการบัญชี Admin', singular: 'Admin', roles: ['SUPER_ADMIN', 'ADMIN'] },
```

กลุ่ม Admin: หน้า "จัดการบัญชี Admin" มีทั้ง SUPER_ADMIN และ ADMIN

**บรรทัด 23**

```ts
}
```

ปิดรายการ

**บรรทัด 25**

```ts
/** ชื่อบทบาทแบบสั้น */
```

คอมเมนต์

**บรรทัด 26**

```ts
export const ROLE_NAME: Record<Role, string> = {
```

สร้างรายการ ROLE_NAME — ชื่อบทบาทแบบสั้นสำหรับแสดงในตารางและแผง

**บรรทัด 27–30**

```ts
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  TECHNICIAN: 'Technician',
  VIEWER: 'Viewer',
```

ชื่อแสดงของแต่ละบทบาท

**บรรทัด 31**

```ts
}
```

ปิดรายการ

**บรรทัด 33**

```ts
/** Super Admin หรือ Admin */
```

คอมเมนต์

**บรรทัด 34**

```ts
export const isAdminRole = (r?: Role) => r === 'SUPER_ADMIN' || r === 'ADMIN'
```

ฟังก์ชัน isAdminRole: ตอบ true ถ้าบทบาทเป็น Super Admin หรือ Admin
