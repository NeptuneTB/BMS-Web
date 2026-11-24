# `backend/src/common/enums/role.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/role.enum.ts`](../../../../../../backend/src/common/enums/role.enum.ts)

## ไฟล์นี้ทำอะไร

รายชื่อบทบาทผู้ใช้ 4 แบบ (ตรงกับหน้าเว็บ)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/decorators/roles.decorator.ts`](../decorators/roles.decorator.ts.md)
- [`backend/src/modules/users/dto/create-user.dto.ts`](../../modules/users/dto/create-user.dto.ts.md)
- [`backend/src/modules/users/dto/update-user.dto.ts`](../../modules/users/dto/update-user.dto.ts.md)
- [`backend/src/modules/users/entities/user.entity.ts`](../../modules/users/entities/user.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1–4**

```ts
/**
 * บทบาทผู้ใช้ (ADR-0002)
 * mockup เดิม: admin L1 → SuperAdmin, admin L2 → Admin, tech → Technician, user → Viewer
 */
```

คอมเมนต์: บทบาทตาม ADR-0002 และการจับคู่กับบทบาทเดิมใน mockup

**บรรทัด 5**

```ts
export enum Role {
```

เริ่มรายการ Role

**บรรทัด 6**

```ts
  SuperAdmin = 'SUPER_ADMIN', // จัดการบัญชีได้ทุกบทบาท รวม Admin คนอื่น
```

SuperAdmin — จัดการบัญชีได้ทุกบทบาท รวม Admin คนอื่น

**บรรทัด 7**

```ts
  Admin = 'ADMIN', // จัดการบัญชีช่าง/ผู้ใช้ทั่วไป + อนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order
```

Admin — จัดการบัญชีช่าง/ผู้ใช้ทั่วไป, แจ้งงาน (My Request) และอนุมัติผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิดงานซ่อม

**บรรทัด 8**

```ts
  Technician = 'TECHNICIAN', // กรอกผลตรวจ + ส่งคำขอเลื่อน/ข้ามรอบ
```

Technician — กรอกผลตรวจ และส่งคำขอเลื่อน/ข้ามรอบ

**บรรทัด 9**

```ts
  Viewer = 'VIEWER', // ดูอย่างเดียว + My Request
```

Viewer — ดูข้อมูลอย่างเดียว (ไม่มี My Request)

**บรรทัด 10**

```ts
}
```

ปิดรายการ
