# `backend/src/common/enums/approval.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/approval.enum.ts`](../../../../../../../backend/src/common/enums/approval.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

สถานะการอนุมัติ และชนิดคำขอเปลี่ยนกำหนด

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
```

คอมเมนต์

**บรรทัด 11**

```ts
export enum ApprovalStatus {
```

เริ่มรายการ ApprovalStatus

**บรรทัด 12**

```ts
  Pending = 'PENDING',
```

Pending — รออนุมัติ

**บรรทัด 13**

```ts
  Approved = 'APPROVED',
```

Approved — อนุมัติแล้ว

**บรรทัด 14**

```ts
  Rejected = 'REJECTED',
```

Rejected — ไม่อนุมัติ

**บรรทัด 15**

```ts
}
```

ปิดรายการ

**บรรทัด 17**

```ts
/** คำขอเปลี่ยนกำหนดรอบตรวจที่ Technician ส่งให้ Admin อนุมัติ */
```

คอมเมนต์

**บรรทัด 18**

```ts
export enum ScheduleChangeType {
```

เริ่มรายการ ScheduleChangeType

**บรรทัด 19**

```ts
  Postpone = 'POSTPONE', // เลื่อนกำหนด
```

Postpone — เลื่อนกำหนด

**บรรทัด 20**

```ts
  Skip = 'SKIP', // ข้ามรอบ
```

Skip — ข้ามรอบ

**บรรทัด 21**

```ts
}
```

ปิดรายการ
