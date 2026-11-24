# `backend/src/common/enums/record-status.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/record-status.enum.ts`](../../../../../../backend/src/common/enums/record-status.enum.ts)

## ไฟล์นี้ทำอะไร

สถานะของ Request ตาม mockup (ค่ายังเป็นภาษาอังกฤษแบบเดิม — หน้าเว็บใช้ภาษาไทยแล้ว ต้องจับคู่ตอนต่อ backend จริง)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../modules/inspection-occurrences/entities/record.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สถานะงาน (Work Status) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum RecordStatus {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  Pending = 'Pending',
```

Pending — รอดำเนินการ

**บรรทัด 4**

```ts
  InProgress = 'In Progress',
```

InProgress — กำลังดำเนินการ

**บรรทัด 5**

```ts
  PendingConfirmation = 'Pending Confirmation', // ช่างส่งงานแล้ว รอ Admin ยืนยัน (หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้)
```

PendingConfirmation — รอการยืนยัน: ช่างส่งงานแล้ว รอ Admin ยืนยัน (หรือยืนยันอัตโนมัติเมื่อครบเวลาที่ตั้งไว้)

**บรรทัด 6**

```ts
  Completed = 'Completed',
```

Completed — เสร็จสิ้น

**บรรทัด 7**

```ts
  Cancelled = 'Cancelled',
```

Cancelled — ยกเลิก

**บรรทัด 8**

```ts
}
```

ปิดรายการ
