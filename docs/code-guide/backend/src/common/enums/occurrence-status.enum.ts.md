# `backend/src/common/enums/occurrence-status.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/occurrence-status.enum.ts`](../../../../../../backend/src/common/enums/occurrence-status.enum.ts)

## ไฟล์นี้ทำอะไร

สถานะของรอบตรวจ (ค่าภาษาอังกฤษที่เก็บในฐานข้อมูล หน้าเว็บแสดงเป็นภาษาไทย)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สถานะรอบตรวจ (Inspection Occurrence) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum OccurrenceStatus {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  Planned = 'PLANNED',
```

Planned — วางแผนแล้ว

**บรรทัด 4**

```ts
  Assigned = 'ASSIGNED',
```

Assigned — มอบหมายแล้ว

**บรรทัด 5**

```ts
  InProgress = 'IN_PROGRESS',
```

InProgress — กำลังดำเนินการ

**บรรทัด 6**

```ts
  PendingApproval = 'PENDING_APPROVAL', // ส่งผลตรวจแล้ว รอ Admin อนุมัติ
```

PendingApproval — ส่งผลตรวจแล้ว รอ Admin อนุมัติ

**บรรทัด 7**

```ts
  Completed = 'COMPLETED',
```

Completed — เสร็จสิ้น

**บรรทัด 8**

```ts
  Overdue = 'OVERDUE',
```

Overdue — เลยกำหนด

**บรรทัด 9**

```ts
  Cancelled = 'CANCELLED',
```

Cancelled — ยกเลิก

**บรรทัด 10**

```ts
  Skipped = 'SKIPPED',
```

Skipped — ข้ามรอบ

**บรรทัด 11**

```ts
}
```

ปิดรายการ
