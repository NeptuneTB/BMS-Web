# `backend/src/modules/inspection-occurrences/calendar.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.service.ts`](../../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานของปฏิทิน (รวมงานตามวัน) — ยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (11 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 12**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 14**

```ts
/** ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์ */
```

คอมเมนต์: ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์

**บรรทัด 15**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 16**

```ts
export class CalendarService {
```

เริ่มประกาศ class CalendarService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 17**

```ts
  /** วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ") */
```

คอมเมนต์: วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ")

**บรรทัด 18–20**

```ts
  async getMonth(year: number, month: number, deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getMonth รับ ปี, เดือน, รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 22**

```ts
  /** รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N) */
```

คอมเมนต์: รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N)

**บรรทัด 23–25**

```ts
  async getDay(date: string, deviceId?: string) {
    // TODO
  }
```

ฟังก์ชัน getDay รับ วันที่, รหัสอุปกรณ์ (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
}
```

ปิด class / รูปร่างข้อมูล
