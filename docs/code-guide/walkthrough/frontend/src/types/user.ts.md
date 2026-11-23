# `frontend/src/types/user.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/types/user.ts`](../../../../../../frontend/src/types/user.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

นิยามบัญชีผู้ใช้และบทบาท (ตรงกับ backend)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (23 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 24**

```ts
/** บทบาทผู้ใช้ (ตรงกับ enum Role ของ backend — ADR-0002) */
```

คอมเมนต์: บทบาทต้องตรงกับ backend

**บรรทัด 25**

```ts
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TECHNICIAN' | 'VIEWER'
```

บทบาทมีได้ 4 แบบเท่านั้น: SUPER_ADMIN, ADMIN, TECHNICIAN (ช่าง), VIEWER (ผู้ใช้ทั่วไป ดูอย่างเดียว)

**บรรทัด 27**

```ts
/** กลุ่มบัญชีในหน้าจัดการบัญชี: admin = Super Admin + Admin */
```

คอมเมนต์

**บรรทัด 28**

```ts
export type ManageKind = 'admin' | 'technician' | 'viewer'
```

กลุ่มของหน้าจัดการบัญชี 3 หน้า: admin (รวม Super Admin กับ Admin), technician, viewer

**บรรทัด 30**

```ts
/** บัญชีผู้ใช้ */
```

คอมเมนต์

**บรรทัด 31**

```ts
export interface User {
```

เริ่มนิยามบัญชีผู้ใช้ 1 คน

**บรรทัด 32**

```ts
  id: string
```

id — รหัสประจำบัญชี (เช่น A001)

**บรรทัด 33**

```ts
  username: string
```

username — ชื่อที่ใช้ล็อกอิน

**บรรทัด 34**

```ts
  role: Role
```

role — บทบาท (1 ใน 4 แบบข้างบน)

**บรรทัด 35–36**

```ts
  firstName: string
  lastName: string
```

ชื่อ และนามสกุล

**บรรทัด 37**

```ts
  empId: string
```

รหัสพนักงาน

**บรรทัด 38**

```ts
  jobTitle: string
```

ตำแหน่งงาน

**บรรทัด 39**

```ts
  company: string
```

บริษัท

**บรรทัด 40**

```ts
  avatar: string
```

รูปโปรไฟล์ (เก็บเป็นข้อความรูป หรือว่างถ้าไม่มี)

**บรรทัด 41**

```ts
  active: boolean
```

active — บัญชีใช้งานได้ไหม (false = ถูกระงับ)

**บรรทัด 42**

```ts
}
```

ปิดนิยาม
