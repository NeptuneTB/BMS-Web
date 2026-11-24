# `backend/src/common/permissions/permissions.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/permissions/`](README.md) · ไฟล์จริง: [`backend/src/common/permissions/permissions.ts`](../../../../../../backend/src/common/permissions/permissions.ts)

## ไฟล์นี้ทำอะไร

ตารางสิทธิ์ตามบทบาทฝั่ง backend (คู่กับ hooks/usePermission.ts ฝั่งหน้าเว็บ) — ฝั่งนี้คือตัวตัดสินจริง ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/users/entities/user.entity.ts`](../../modules/users/entities/user.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { User } from '../../modules/users/entities/user.entity.ts';
```

ดึงนิยามผู้ใช้

**บรรทัด 3**

```ts
/** ตารางสิทธิ์ตามบทบาท (เทียบ Perm ใน mockup) */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const Perm = {
```

เริ่มตาราง Perm

**บรรทัด 5–8**

```ts
  /** Technician + Admin + Super Admin แก้ไขข้อมูลได้ */
  canEdit(user: User | null) {
    // TODO
  },
```

canEdit — Technician / Admin / Super Admin แก้ไขได้ (ยังไม่ได้ทำ)

**บรรทัด 9–12**

```ts
  /** เฉพาะ Admin / Super Admin ลบรายการได้ */
  canDelete(user: User | null) {
    // TODO
  },
```

canDelete — Admin / Super Admin ลบได้ (ยังไม่ได้ทำ)

**บรรทัด 13–16**

```ts
  /** Viewer + Admin + Super Admin เห็น My Request */
  canMyRequest(user: User | null) {
    // TODO
  },
```

canMyRequest — เฉพาะ Admin / Super Admin เห็น My Request (ยังไม่ได้ทำ)

**บรรทัด 17–20**

```ts
  /** Admin + Super Admin จัดการบัญชี Technician / Viewer */
  canManageStaff(user: User | null) {
    // TODO
  },
```

canManageStaff — Admin / Super Admin จัดการบัญชีช่างและผู้ใช้ทั่วไป (ยังไม่ได้ทำ)

**บรรทัด 21–24**

```ts
  /** เฉพาะ Super Admin จัดการบัญชี Admin */
  canManageAdmins(user: User | null) {
    // TODO
  },
```

canManageAdmins — Super Admin จัดการบัญชี Admin (ยังไม่ได้ทำ)

**บรรทัด 25–28**

```ts
  /** Admin + Super Admin อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order */
  canApprove(user: User | null) {
    // TODO
  },
```

canApprove — Admin / Super Admin อนุมัติงาน (ยังไม่ได้ทำ)

**บรรทัด 29**

```ts
};
```

ปิดตาราง
