# `backend/src/common/constants/queues.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/constants/queues.ts`](../../../../../../../backend/src/common/constants/queues.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ชื่อคิวงานเบื้องหลัง (BullMQ บน Redis) — API ส่งงานเข้าคิว Worker หยิบไปทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** ชื่อ Queue ของ BullMQ */
```

คอมเมนต์

**บรรทัด 11**

```ts
export const QUEUES = {
```

เริ่มรายการ

**บรรทัด 12**

```ts
  notifications: 'notifications',
```

คิวแจ้งเตือน

**บรรทัด 13**

```ts
  inspectionScheduler: 'inspection-scheduler',
```

คิวสร้างรอบตรวจล่วงหน้า

**บรรทัด 14**

```ts
  reports: 'reports',
```

คิวสร้างรายงาน

**บรรทัด 15**

```ts
  fileProcessing: 'file-processing',
```

คิวจัดการไฟล์

**บรรทัด 16**

```ts
  outbox: 'outbox',
```

คิวส่งงานจากกล่อง Outbox

**บรรทัด 17**

```ts
} as const;
```

ปิดรายการ
