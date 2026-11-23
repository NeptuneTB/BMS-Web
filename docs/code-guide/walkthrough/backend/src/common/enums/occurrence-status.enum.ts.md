# `backend/src/common/enums/occurrence-status.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/occurrence-status.enum.ts`](../../../../../../../backend/src/common/enums/occurrence-status.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

สถานะของรอบตรวจ (ค่าภาษาอังกฤษที่เก็บในฐานข้อมูล หน้าเว็บแสดงเป็นภาษาไทย)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** สถานะรอบตรวจ (Inspection Occurrence) */
```

คอมเมนต์

**บรรทัด 11**

```ts
export enum OccurrenceStatus {
```

เริ่มรายการ

**บรรทัด 12**

```ts
  Planned = 'PLANNED',
```

Planned — วางแผนแล้ว

**บรรทัด 13**

```ts
  Assigned = 'ASSIGNED',
```

Assigned — มอบหมายแล้ว

**บรรทัด 14**

```ts
  InProgress = 'IN_PROGRESS',
```

InProgress — กำลังดำเนินการ

**บรรทัด 15**

```ts
  PendingApproval = 'PENDING_APPROVAL', // ส่งผลตรวจแล้ว รอ Admin อนุมัติ
```

PendingApproval — ส่งผลตรวจแล้ว รอ Admin อนุมัติ

**บรรทัด 16**

```ts
  Completed = 'COMPLETED',
```

Completed — เสร็จสิ้น

**บรรทัด 17**

```ts
  Overdue = 'OVERDUE',
```

Overdue — เลยกำหนด

**บรรทัด 18**

```ts
  Cancelled = 'CANCELLED',
```

Cancelled — ยกเลิก

**บรรทัด 19**

```ts
  Skipped = 'SKIPPED',
```

Skipped — ข้ามรอบ

**บรรทัด 20**

```ts
}
```

ปิดรายการ
