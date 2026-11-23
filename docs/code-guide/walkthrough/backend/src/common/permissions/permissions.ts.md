# `backend/src/common/permissions/permissions.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/permissions/permissions.ts`](../../../../../../../backend/src/common/permissions/permissions.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตารางสิทธิ์ตามบทบาทฝั่ง backend (คู่กับ hooks/usePermission.ts ฝั่งหน้าเว็บ) — ฝั่งนี้คือตัวตัดสินจริง ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import type { User } from '../../modules/users/entities/user.entity.ts';
```

ดึงนิยามผู้ใช้

**บรรทัด 14**

```ts
/** ตารางสิทธิ์ตามบทบาท (เทียบ Perm ใน mockup) */
```

คอมเมนต์

**บรรทัด 15**

```ts
export const Perm = {
```

เริ่มตาราง Perm

**บรรทัด 16–19**

```ts
  /** Technician + Admin + Super Admin แก้ไขข้อมูลได้ */
  canEdit(user: User | null) {
    // TODO
  },
```

canEdit — Technician / Admin / Super Admin แก้ไขได้ (ยังไม่ได้ทำ)

**บรรทัด 20–23**

```ts
  /** เฉพาะ Admin / Super Admin ลบรายการได้ */
  canDelete(user: User | null) {
    // TODO
  },
```

canDelete — Admin / Super Admin ลบได้ (ยังไม่ได้ทำ)

**บรรทัด 24–27**

```ts
  /** Viewer + Admin + Super Admin เห็น My Request */
  canMyRequest(user: User | null) {
    // TODO
  },
```

canMyRequest — Viewer / Admin / Super Admin เห็น My Request (ยังไม่ได้ทำ)

**บรรทัด 28–31**

```ts
  /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
  canManageStaff(user: User | null) {
    // TODO
  },
```

canManageStaff — Admin / Super Admin จัดการบัญชีช่างและผู้ใช้ทั่วไป (ยังไม่ได้ทำ)

**บรรทัด 32–35**

```ts
  /** เฉพาะ Super Admin จัดการบัญชี Admin */
  canManageAdmins(user: User | null) {
    // TODO
  },
```

canManageAdmins — Super Admin จัดการบัญชี Admin (ยังไม่ได้ทำ)

**บรรทัด 36–39**

```ts
  /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
  canApprove(user: User | null) {
    // TODO
  },
```

canApprove — Admin / Super Admin อนุมัติงาน (ยังไม่ได้ทำ)

**บรรทัด 40**

```ts
};
```

ปิดตาราง
