# `backend/src/modules/notifications/notification-delivery.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/notifications/`](README.md) · ไฟล์จริง: [`backend/src/modules/notifications/notification-delivery.service.ts`](../../../../../../backend/src/modules/notifications/notification-delivery.service.ts)

## ไฟล์นี้ทำอะไร

ตัวส่งแจ้งเตือนเข้ากระดิ่งบนเว็บ และบันทึกว่าส่งแล้ว/อ่านแล้ว

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/notifications/notifications.module.ts`](notifications.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs */
```

คอมเมนต์: ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class NotificationDeliveryService {
```

เริ่มประกาศ class NotificationDeliveryService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น) */
```

คอมเมนต์: ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น)

**บรรทัด 7–9**

```ts
  async deliver(notificationId: string) {
    // TODO
  }
```

ฟังก์ชัน deliver รับ รหัสแจ้งเตือน (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** บันทึก delivery attempt */
```

คอมเมนต์: บันทึก delivery attempt

**บรรทัด 12–14**

```ts
  async logAttempt(notificationId: string, channel: string, ok: boolean, error?: string) {
    // TODO
  }
```

ฟังก์ชัน logAttempt รับ รหัสแจ้งเตือน, ช่องทาง, สำเร็จไหม, ข้อผิดพลาด (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** อ่านแล้ว */
```

คอมเมนต์: อ่านแล้ว

**บรรทัด 17–19**

```ts
  async markRead(notificationId: string, userId: string) {
    // TODO
  }
```

ฟังก์ชัน markRead รับ รหัสแจ้งเตือน, รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** อ่านทั้งหมด */
```

คอมเมนต์: อ่านทั้งหมด

**บรรทัด 22–24**

```ts
  async markAllRead(userId: string) {
    // TODO
  }
```

ฟังก์ชัน markAllRead รับ รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 25**

```ts
}
```

ปิด class / รูปร่างข้อมูล
