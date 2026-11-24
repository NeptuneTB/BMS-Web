# `backend/src/modules/inspection-occurrences/calendar.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานของปฏิทิน (รวมงานตามวัน) — ยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](calendar.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์ */
```

คอมเมนต์: ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class CalendarService {
```

เริ่มประกาศ class CalendarService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ") */
```

คอมเมนต์: วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ")

**บรรทัด 7–9**

```ts
  async getMonth(year: number, month: number, deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getMonth รับ ปี, เดือน, รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N) */
```

คอมเมนต์: รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N)

**บรรทัด 12–14**

```ts
  async getDay(date: string, deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getDay รับ วันที่, รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 15**

```ts
}
```

ปิด class / รูปร่างข้อมูล
