# `backend/src/common/enums/approval.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/approval.enum.ts`](../../../../../../backend/src/common/enums/approval.enum.ts)

## ไฟล์นี้ทำอะไร

สถานะการอนุมัติ และชนิดคำขอเปลี่ยนกำหนด

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สถานะการอนุมัติของ Admin (ผลตรวจ / คำขอเลื่อน-ข้ามรอบ / การปิด Work Order) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum ApprovalStatus {
```

เริ่มรายการ ApprovalStatus

**บรรทัด 3**

```ts
  Pending = 'PENDING',
```

Pending — รออนุมัติ

**บรรทัด 4**

```ts
  Approved = 'APPROVED',
```

Approved — อนุมัติแล้ว

**บรรทัด 5**

```ts
  Rejected = 'REJECTED',
```

Rejected — ไม่อนุมัติ

**บรรทัด 6**

```ts
}
```

ปิดรายการ

**บรรทัด 8**

```ts
/** คำขอเปลี่ยนกำหนดรอบตรวจที่ Technician ส่งให้ Admin อนุมัติ */
```

คอมเมนต์

**บรรทัด 9**

```ts
export enum ScheduleChangeType {
```

เริ่มรายการ ScheduleChangeType

**บรรทัด 10**

```ts
  Postpone = 'POSTPONE', // เลื่อนกำหนด
```

Postpone — เลื่อนกำหนด

**บรรทัด 11**

```ts
  Skip = 'SKIP', // ข้ามรอบ
```

Skip — ข้ามรอบ

**บรรทัด 12**

```ts
}
```

ปิดรายการ
