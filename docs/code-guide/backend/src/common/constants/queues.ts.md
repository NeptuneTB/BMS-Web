# `backend/src/common/constants/queues.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/constants/`](README.md) · ไฟล์จริง: [`backend/src/common/constants/queues.ts`](../../../../../../backend/src/common/constants/queues.ts)

## ไฟล์นี้ทำอะไร

ชื่อคิวงานเบื้องหลัง (BullMQ บน Redis) — API ส่งงานเข้าคิว Worker หยิบไปทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ชื่อ Queue ของ BullMQ */
```

คอมเมนต์

**บรรทัด 2**

```ts
export const QUEUES = {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  notifications: 'notifications',
```

คิวแจ้งเตือน

**บรรทัด 4**

```ts
  inspectionScheduler: 'inspection-scheduler',
```

คิวสร้างรอบตรวจล่วงหน้า

**บรรทัด 5**

```ts
  reports: 'reports',
```

คิวสร้างรายงาน

**บรรทัด 6**

```ts
  fileProcessing: 'file-processing',
```

คิวจัดการไฟล์

**บรรทัด 7**

```ts
  outbox: 'outbox',
```

คิวส่งงานจากกล่อง Outbox

**บรรทัด 8**

```ts
} as const;
```

ปิดรายการ
