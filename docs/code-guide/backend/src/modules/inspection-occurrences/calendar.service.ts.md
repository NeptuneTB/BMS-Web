# `backend/src/modules/inspection-occurrences/calendar.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/calendar.service.ts`](../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts) · 39 บรรทัด

## ไฟล์นี้ทำอะไร

ดึงรายการ Request ในช่วงวันที่สำหรับแสดงบนปฏิทิน

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `isYmd`, `parseYmd`
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md) — `RecordsService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](calendar.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](inspection-occurrences.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `CalendarService`

Service / Provider · export · [บรรทัด 6](../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts#L6)

```ts
export class CalendarService
```

ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์

#### `CalendarService.getMonth`

method · [บรรทัด 11](../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts#L11)

```ts
async getMonth(year: number, month: number, deviceId?: string)
```

รายการทั้งเดือน (month = 1-12)

#### `CalendarService.getDay`

method · [บรรทัด 30](../../../../../../backend/src/modules/inspection-occurrences/calendar.service.ts#L30)

```ts
async getDay(date: string, deviceId?: string)
```

รายการในวันนั้น
