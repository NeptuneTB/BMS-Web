# `backend/src/common/enums/work-order-status.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/work-order-status.enum.ts`](../../../../../../../backend/src/common/enums/work-order-status.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

สถานะและความเร่งด่วนของงานซ่อม

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** สถานะ Work Order */
```

คอมเมนต์

**บรรทัด 11**

```ts
export enum WorkOrderStatus {
```

เริ่มรายการสถานะ

**บรรทัด 12**

```ts
  Open = 'OPEN',
```

Open — เปิดงาน

**บรรทัด 13**

```ts
  Triaged = 'TRIAGED',
```

Triaged — คัดกรองแล้ว

**บรรทัด 14**

```ts
  Assigned = 'ASSIGNED',
```

Assigned — มอบหมายแล้ว

**บรรทัด 15**

```ts
  InProgress = 'IN_PROGRESS',
```

InProgress — กำลังดำเนินการ

**บรรทัด 16**

```ts
  OnHold = 'ON_HOLD',
```

OnHold — พักงาน

**บรรทัด 17**

```ts
  Completed = 'COMPLETED',
```

Completed — ซ่อมเสร็จ

**บรรทัด 18**

```ts
  Verified = 'VERIFIED',
```

Verified — ตรวจรับแล้ว

**บรรทัด 19**

```ts
  PendingCloseApproval = 'PENDING_CLOSE_APPROVAL', // ขอปิดงาน รอ Admin อนุมัติ
```

PendingCloseApproval — ขอปิดงาน รอ Admin อนุมัติ

**บรรทัด 20**

```ts
  Closed = 'CLOSED',
```

Closed — ปิดงาน

**บรรทัด 21**

```ts
  Cancelled = 'CANCELLED',
```

Cancelled — ยกเลิก

**บรรทัด 22**

```ts
}
```

ปิดรายการ

**บรรทัด 24**

```ts
/** ความเร่งด่วน */
```

คอมเมนต์

**บรรทัด 25–30**

```ts
export enum WorkOrderPriority {
  Low = 'LOW',
  Medium = 'MEDIUM',
  High = 'HIGH',
  Critical = 'CRITICAL',
}
```

ความเร่งด่วน: Low ต่ำ / Medium กลาง / High สูง / Critical สำคัญ
