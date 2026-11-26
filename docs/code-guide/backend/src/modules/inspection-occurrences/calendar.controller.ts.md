# `backend/src/modules/inspection-occurrences/calendar.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts) · 31 บรรทัด

## ไฟล์นี้ทำอะไร

API ปฏิทิน: ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์เดียว ตามช่วงเดือน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](calendar.service.ts.md) — `CalendarService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `CalendarController`

Controller (รับคำขอ API) · export · [บรรทัด 6](../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts#L6)

```ts
export class CalendarController
```

ปฏิทิน (ทุกบทบาทดูได้)

#### `CalendarController.getMonth`

method · [บรรทัด 12](../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts#L12)

**API:** `GET /api/v1/calendar`

```ts
getMonth( @Query('year') year: string, @Query('month') month: string, @Query('deviceId') deviceId?: string, )
```

ปฏิทินรายเดือน (?year=&month=&deviceId=)

#### `CalendarController.getDay`

method · [บรรทัด 26](../../../../../../backend/src/modules/inspection-occurrences/calendar.controller.ts#L26)

**API:** `GET /api/v1/calendar/:date`

```ts
getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string)
```

รายการในวันนั้น
