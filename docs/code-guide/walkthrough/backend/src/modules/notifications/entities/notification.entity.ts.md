# `backend/src/modules/notifications/entities/notification.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/entities/notification.entity.ts`](../../../../../../../../backend/src/modules/notifications/entities/notification.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** รายการแจ้งเตือน (คำนวณจากงานที่ใกล้ถึง/เลยกำหนด) */
```

คอมเมนต์: รายการแจ้งเตือน (คำนวณจากงานที่ใกล้ถึง/เลยกำหนด)

**บรรทัด 11**

```ts
export interface NotificationItem {
```

เริ่มประกาศ รูปร่างข้อมูล NotificationItem และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  recordId: string;
```

recordId — รหัส Request (ข้อความ)

**บรรทัด 13**

```ts
  deviceId: string;
```

deviceId — รหัสอุปกรณ์ (ข้อความ)

**บรรทัด 14**

```ts
  date: string;
```

date — วันที่ (ข้อความ)

**บรรทัด 15**

```ts
  diff: number; // จำนวนวันจากวันนี้ (ลบ = เลยกำหนด)
```

diff — ช่อง diff (ตัวเลข) — จำนวนวันจากวันนี้ (ลบ = เลยกำหนด)

**บรรทัด 16**

```ts
  urgent: boolean; // <= 7 วัน
```

urgent — ช่อง urgent (จริง/เท็จ) — <= 7 วัน

**บรรทัด 17**

```ts
}
```

ปิด class / รูปร่างข้อมูล
