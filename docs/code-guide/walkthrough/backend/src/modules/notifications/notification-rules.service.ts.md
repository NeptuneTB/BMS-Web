# `backend/src/modules/notifications/notification-rules.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/notifications/notification-rules.service.ts`](../../../../../../../backend/src/modules/notifications/notification-rules.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

กฎการแจ้งเตือน: แจ้งล่วงหน้ากี่วัน แจ้งใครบ้าง

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 13**

```ts
/** กฎแจ้งเตือน (ปรับได้จาก Settings ไม่ hardcode) */
```

คอมเมนต์: กฎแจ้งเตือน (ปรับได้จาก Settings ไม่ hardcode)

**บรรทัด 14**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 15**

```ts
export class NotificationRulesService {
```

เริ่มประกาศ class NotificationRulesService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 16**

```ts
  /** อ่านกฎ: 7 / 3 / 1 วันก่อน, วันครบกำหนด, เกินกำหนด */
```

คอมเมนต์: อ่านกฎ: 7 / 3 / 1 วันก่อน, วันครบกำหนด, เกินกำหนด

**บรรทัด 17–19**

```ts
  async getRules() {
    // TODO
  }
```

ฟังก์ชัน getRules (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** คำนวณว่าต้องแจ้งเมื่อไร ใครบ้าง */
```

คอมเมนต์: คำนวณว่าต้องแจ้งเมื่อไร ใครบ้าง

**บรรทัด 22–24**

```ts
  async planNotifications(occurrenceId: string) {
    // TODO
  }
```

ฟังก์ชัน planNotifications รับ รหัสรอบตรวจ (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** กันส่งซ้ำ */
```

คอมเมนต์: กันส่งซ้ำ

**บรรทัด 27–29**

```ts
  buildIdempotencyKey(occurrenceId: string, ruleKey: string, channel: string) {
    // TODO
  }
```

ฟังก์ชัน buildIdempotencyKey รับ รหัสรอบตรวจ, ruleKey, ช่องทาง
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 30**

```ts
}
```

ปิด class / รูปร่างข้อมูล
