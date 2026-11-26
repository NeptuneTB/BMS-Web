# `backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts`](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts) · 41 บรรทัด

## ไฟล์นี้ทำอะไร

ทะเบียนโมดูล Request / รอบตรวจ / ปฏิทิน / My Request / คำขอเลื่อน-ข้ามรอบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/modules/equipment/equipment.module.ts`](../equipment/equipment.module.ts.md) — `EquipmentModule`
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](auto-confirm.service.ts.md) — `AutoConfirmService`
- [`backend/src/modules/inspection-occurrences/calendar.controller.ts`](calendar.controller.ts.md) — `CalendarController`
- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](calendar.service.ts.md) — `CalendarService`
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](my-requests.controller.ts.md) — `MyRequestsController`
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](records.controller.ts.md) — `RecordsController`
- [`backend/src/modules/inspection-occurrences/records.repository.ts`](records.repository.ts.md) — `RecordsRepository`
- [`backend/src/modules/inspection-occurrences/records.service.ts`](records.service.ts.md) — `RecordsService`
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](recurrence.service.ts.md) — `RecurrenceService`
- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](schedule-changes.controller.ts.md) — `RecordScheduleChangesController`, `ScheduleChangesController`
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](schedule-changes.service.ts.md) — `ScheduleChangesService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)
- [`backend/src/modules/dashboard/dashboard.module.ts`](../dashboard/dashboard.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `InspectionOccurrencesModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 21](../../../../../../backend/src/modules/inspection-occurrences/inspection-occurrences.module.ts#L21)

```ts
export class InspectionOccurrencesModule {}
```

Request / รอบตรวจ / My Request / ปฏิทิน / คำขอเลื่อน-ข้ามรอบ (เดิมโมดูล records + calendar ตาม mockup — ADR-0002)
รอบตรวจตั้งที่ Request เอง (ยังไม่มี Maintenance Plan): รอบถัดไปสร้างเมื่อรอบนี้ปิด (recurrence.service.ts)
