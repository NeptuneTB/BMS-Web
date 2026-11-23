# `backend/src/modules/notifications/entities/notification-log.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/entities/notification-log.entity.ts`](../../../../../../../../backend/src/modules/notifications/entities/notification-log.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** แถวใน notification_logs */
```

คอมเมนต์: แถวใน notification_logs

**บรรทัด 11**

```ts
export interface NotificationLog {
```

เริ่มประกาศ รูปร่างข้อมูล NotificationLog และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  notificationId: string;
```

notificationId — รหัสแจ้งเตือน (ข้อความ)

**บรรทัด 14**

```ts
  channel: 'IN_APP'; // แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น
```

channel — ช่องทาง (เลือกได้: 'IN_APP') — แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น

**บรรทัด 15**

```ts
  status: 'SENT' | 'FAILED';
```

status — สถานะ (เลือกได้: 'SENT' | 'FAILED')

**บรรทัด 16**

```ts
  attempt: number;
```

attempt — ช่อง attempt (ตัวเลข)

**บรรทัด 17**

```ts
  error?: string;
```

error — ข้อผิดพลาด (ข้อความ, ไม่บังคับ)

**บรรทัด 18**

```ts
  idempotencyKey: string;
```

idempotencyKey — กุญแจกันทำซ้ำ (ข้อความ)

**บรรทัด 19**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 20**

```ts
}
```

ปิด class / รูปร่างข้อมูล
