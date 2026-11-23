# `backend/src/modules/notifications/notification-delivery.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/notification-delivery.service.ts`](../../../../../../../backend/src/modules/notifications/notification-delivery.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวส่งแจ้งเตือนเข้ากระดิ่งบนเว็บ และบันทึกว่าส่งแล้ว/อ่านแล้ว

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 13**

```ts
/** ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs */
```

คอมเมนต์: ส่งแจ้งเตือนตามช่องทาง + บันทึก notification_logs

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 15**

```ts
export class NotificationDeliveryService {
```

เริ่มประกาศ class NotificationDeliveryService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 16**

```ts
  /** ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น) */
```

คอมเมนต์: ส่งตามช่องทาง (กระดิ่งบนเว็บเท่านั้น)

**บรรทัด 17–19**

```ts
  async deliver(notificationId: string) {
    // TODO
  }
```

ฟังก์ชัน deliver รับ รหัสแจ้งเตือน (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** บันทึก delivery attempt */
```

คอมเมนต์: บันทึก delivery attempt

**บรรทัด 22–24**

```ts
  async logAttempt(notificationId: string, channel: string, ok: boolean, error?: string) {
    // TODO
  }
```

ฟังก์ชัน logAttempt รับ รหัสแจ้งเตือน, ช่องทาง, สำเร็จไหม, ข้อผิดพลาด (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** อ่านแล้ว */
```

คอมเมนต์: อ่านแล้ว

**บรรทัด 27–29**

```ts
  async markRead(notificationId: string, userId: string) {
    // TODO
  }
```

ฟังก์ชัน markRead รับ รหัสแจ้งเตือน, รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** อ่านทั้งหมด */
```

คอมเมนต์: อ่านทั้งหมด

**บรรทัด 32–34**

```ts
  async markAllRead(userId: string) {
    // TODO
  }
```

ฟังก์ชัน markAllRead รับ รหัสผู้ใช้ (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 35**

```ts
}
```

ปิด class / รูปร่างข้อมูล
