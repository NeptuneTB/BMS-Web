# `backend/src/modules/notifications/entities/notification-log.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/entities/notification-log.entity.ts`](../../../../../../../backend/src/modules/notifications/entities/notification-log.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "การแจ้งเตือน (กระดิ่ง)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** แถวใน notification_logs */
```

คอมเมนต์: แถวใน notification_logs

**บรรทัด 2**

```ts
export interface NotificationLog {
```

เริ่มประกาศ รูปร่างข้อมูล NotificationLog และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  notificationId: string;
```

notificationId — รหัสแจ้งเตือน (ข้อความ)

**บรรทัด 5**

```ts
  channel: 'IN_APP'; // แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น
```

channel — ช่องทาง (เลือกได้: 'IN_APP') — แจ้งเตือนผ่านกระดิ่งบนเว็บเท่านั้น

**บรรทัด 6**

```ts
  status: 'SENT' | 'FAILED';
```

status — สถานะ (เลือกได้: 'SENT' | 'FAILED')

**บรรทัด 7**

```ts
  attempt: number;
```

attempt — ช่อง attempt (ตัวเลข)

**บรรทัด 8**

```ts
  error?: string;
```

error — ข้อผิดพลาด (ข้อความ, ไม่บังคับ)

**บรรทัด 9**

```ts
  idempotencyKey: string;
```

idempotencyKey — กุญแจกันทำซ้ำ (ข้อความ)

**บรรทัด 10**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 11**

```ts
}
```

ปิด class / รูปร่างข้อมูล
