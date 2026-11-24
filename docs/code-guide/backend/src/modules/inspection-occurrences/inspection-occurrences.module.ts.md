# `backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts)

## ไฟล์นี้ทำอะไร

ประกอบร่างโมดูล "รอบตรวจ / Request / ปฏิทิน" — บอก NestJS ว่าโมดูลนี้มี controller (ตัวรับคำขอ) และ service (ตัวทำงาน) อะไรบ้าง แล้วนำไปลงทะเบียนใน app.module.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](calendar.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](calendar.service.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.controller.ts`](inspection-occurrences.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.repository.ts`](inspection-occurrences.repository.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.service.ts`](inspection-occurrences.service.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Module } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Module

**บรรทัด 2**

```ts
import { InspectionOccurrencesController } from './inspection-occurrences.controller.ts';
```

ดึง InspectionOccurrencesController (ตัวรับคำขอ) มาใช้ — จากไฟล์ inspection-occurrences.controller.ts

**บรรทัด 3**

```ts
import { InspectionOccurrencesService } from './inspection-occurrences.service.ts';
```

ดึง InspectionOccurrencesService (ตัวทำงาน) มาใช้ — จากไฟล์ inspection-occurrences.service.ts

**บรรทัด 4**

```ts
import { InspectionOccurrencesRepository } from './inspection-occurrences.repository.ts';
```

ดึง InspectionOccurrencesRepository (ตัวติดต่อฐานข้อมูล) มาใช้ — จากไฟล์ inspection-occurrences.repository.ts

**บรรทัด 5**

```ts
// เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน
```

คอมเมนต์: เดิมโมดูล records + calendar ตาม mockup (ADR-0002): Request / งานตรวจ / ปฏิทิน

**บรรทัด 6**

```ts
import { RecordsController } from './records.controller.ts';
```

ดึง RecordsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ records.controller.ts

**บรรทัด 7**

```ts
import { MyRequestsController } from './my-requests.controller.ts';
```

ดึง MyRequestsController (ตัวรับคำขอ) มาใช้ — จากไฟล์ my-requests.controller.ts

**บรรทัด 8**

```ts
import { RecordsService } from './records.service.ts';
```

ดึง RecordsService (ตัวทำงาน) มาใช้ — จากไฟล์ records.service.ts

**บรรทัด 9**

```ts
import { CalendarController } from './calendar.controller.ts';
```

ดึง CalendarController (ตัวรับคำขอ) มาใช้ — จากไฟล์ calendar.controller.ts

**บรรทัด 10**

```ts
import { CalendarService } from './calendar.service.ts';
```

ดึง CalendarService (ตัวทำงาน) มาใช้ — จากไฟล์ calendar.service.ts

**บรรทัด 12–16**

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

**บรรทัด 17**

```ts
export class InspectionOccurrencesModule {}
```

ประกาศ class InspectionOccurrencesModule (โมดูล) และส่งออกให้ไฟล์อื่นใช้ — ตัวนี้ว่าง เพราะหน้าที่ทั้งหมดอยู่ในป้ายด้านบน
