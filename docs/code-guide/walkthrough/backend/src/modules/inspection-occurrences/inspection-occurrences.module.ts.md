# `backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](../../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (21 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 22**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 23**

```ts
import { InspectionOccurrencesController } from './inspection-occurrences.controller.ts';
```

ดึง InspectionOccurrencesController (ตัวรับคำขอ) มาใช้ — จากไฟล์ inspection-occurrences.controller.ts

**บรรทัด 24**

```ts
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
```

ดึง InspectionOccurrencesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-occurrences.service.ts

**บรรทัด 25**

```ts
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.ts';
```

ดึง InspectionOccurrencesRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ inspection-occurrences.repository.ts

**บรรทัด 26**

```ts
// เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน
```

คอมเมนต์: เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน

**บรรทัด 27**

```ts
import { RecordsController } from './records.controller.ts';
```

ดึง RecordsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ records.controller.ts

**บรรทัด 28**

```ts
import { MyRequestsController } from './my-requests.controller.ts';
```

ดึง MyRequestsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ my-requests.controller.ts

**บรรทัด 29**

```ts
import { RecordsService } from './records.service.ts';
```

ดึง RecordsService (ตัวทำงาน) มาใช้ — จากไฟล์ records.service.ts

**บรรทัด 30**

```ts
import { CalendarController } from './calendar.controller.ts';
```

ดึง CalendarController (ตัวรับคำขอ) มาใช้ — จากไฟล์ calendar.controller.ts

**บรรทัด 31**

```ts
import { CalendarService } from './calendar.service.ts';
```

ดึง CalendarService (ตัวทำงาน) มาใช้ — จากไฟล์ calendar.service.ts

**บรรทัด 33–37**

```ts
@Module({
  controllers: [InspectionOccurrencesController, RecordsController, MyRequestsController, CalendarController],
  providers: [InspectionOccurrencesService, InspectionOccurrencesRepository, RecordsService, CalendarService],
  exports: [InspectionOccurrencesService, RecordsService],
})
```

ป้าย @Module — ประกอบโมดูล:
- controllers = ตัวรับคำขอของโมดูลนี้: InspectionOccurrencesController, RecordsController, MyRequestsController, CalendarController
- providers = ตัวทำงานที่โมดูลนี้สร้าง: InspectionOccurrencesService, InspectionOccurrencesRepository, RecordsService, CalendarService
- exports = ให้โมดูลอื่นยืมใช้ได้: InspectionOccurrencesService, RecordsService

**บรรทัด 38**

```ts
export class InspectionOccurrencesModule {}
```

ประกาศ class InspectionOccurrencesModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
