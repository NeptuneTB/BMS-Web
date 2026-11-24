# `backend/src/common/enums/work-order-status.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/work-order-status.enum.ts`](../../../../../../backend/src/common/enums/work-order-status.enum.ts)

## ไฟล์นี้ทำอะไร

สถานะและความเร่งด่วนของงานซ่อม

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สถานะ Work Order */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum WorkOrderStatus {
```

เริ่มรายการสถานะ

**บรรทัด 3**

```ts
  Open = 'OPEN',
```

Open — เปิดงาน

**บรรทัด 4**

```ts
  Triaged = 'TRIAGED',
```

Triaged — คัดกรองแล้ว

**บรรทัด 5**

```ts
  Assigned = 'ASSIGNED',
```

Assigned — มอบหมายแล้ว

**บรรทัด 6**

```ts
  InProgress = 'IN_PROGRESS',
```

InProgress — กำลังดำเนินการ

**บรรทัด 7**

```ts
  OnHold = 'ON_HOLD',
```

OnHold — พักงาน

**บรรทัด 8**

```ts
  Completed = 'COMPLETED',
```

Completed — ซ่อมเสร็จ

**บรรทัด 9**

```ts
  Verified = 'VERIFIED',
```

Verified — ตรวจรับแล้ว

**บรรทัด 10**

```ts
  PendingCloseApproval = 'PENDING_CLOSE_APPROVAL', // ขอปิดงาน รอ Admin อนุมัติ
```

PendingCloseApproval — ขอปิดงาน รอ Admin อนุมัติ

**บรรทัด 11**

```ts
  Closed = 'CLOSED',
```

Closed — ปิดงาน

**บรรทัด 12**

```ts
  Cancelled = 'CANCELLED',
```

Cancelled — ยกเลิก

**บรรทัด 13**

```ts
}
```

ปิดรายการ

**บรรทัด 15**

```ts
/** ความเร่งด่วน */
```

คอมเมนต์

**บรรทัด 16–21**

```ts
export enum WorkOrderPriority {
  Low = 'LOW',
  Medium = 'MEDIUM',
  High = 'HIGH',
  Critical = 'CRITICAL',
}
```

ความเร่งด่วน: Low ต่ำ / Medium กลาง / High สูง / Critical สำคัญ
