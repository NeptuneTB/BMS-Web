# `frontend/src/types/record.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/record.ts`](../../../../../frontend/src/types/record.ts) · 80 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูล Request: สถานะ (ข้อความไทย) รอบตรวจ คำขอเลื่อน/ข้ามรอบ ผู้ลงนาม

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `RecordStatusTh`, `RecurrenceUnit`
- [`frontend/src/types/attachment.ts`](attachment.ts.md) — `Attachment`
- [`frontend/src/types/device.ts`](device.ts.md) — `Device`, `InspectionValue`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/api/status-codes.ts`](../api/status-codes.ts.md)
- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/calendar/DayPopup.tsx`](../components/calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../components/detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](../components/detail/sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/StatusBadge.tsx`](../components/ui/StatusBadge.tsx.md)
- [`frontend/src/constants/status.ts`](../constants/status.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)
- [`frontend/src/types/dashboard.ts`](dashboard.ts.md)
- [`frontend/src/types/notification.ts`](notification.ts.md)
- [`frontend/src/types/work-order.ts`](work-order.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `RecordStatus`

ชนิดข้อมูล (type) · export · [บรรทัด 6](../../../../../frontend/src/types/record.ts#L6)

```ts
export type RecordStatus = RecordStatusTh
```

สถานะงานเป็นข้อความไทย (รอดำเนินการ / กำลังดำเนินการ / รอการยืนยัน / เสร็จสิ้น / ยกเลิก / ข้ามรอบ) — รหัสคู่กันดู RECORD_STATUS_TH ใน @bms/shared

### `Recurrence`

ชนิดข้อมูล (type) · export · [บรรทัด 12](../../../../../frontend/src/types/record.ts#L12)

```ts
export interface Recurrence {
```

รอบตรวจ: ทุก interval × unit (นับจากวันที่กำหนด ไม่ใช่วันที่ทำเสร็จ)

### `ScheduleChange`

ชนิดข้อมูล (type) · export · [บรรทัด 18](../../../../../frontend/src/types/record.ts#L18)

```ts
export interface ScheduleChange {
```

คำขอเลื่อน / ข้ามรอบ

### `SignatureBlock`

ชนิดข้อมูล (type) · export · [บรรทัด 34](../../../../../frontend/src/types/record.ts#L34)

```ts
export interface SignatureBlock {
```

ผู้ลงนาม

### `MaintenanceRecord`

ชนิดข้อมูล (type) · export · [บรรทัด 42](../../../../../frontend/src/types/record.ts#L42)

```ts
export interface MaintenanceRecord {
```

รายการ Request / งานตรวจสอบ

### `RecordSummary`

ชนิดข้อมูล (type) · export · [บรรทัด 69](../../../../../frontend/src/types/record.ts#L69)

```ts
export interface RecordSummary {
```

รายการแบบย่อ + อุปกรณ์ (ใช้ใน Home / My Request / ปฏิทิน)

### `RecordSection`

ชนิดข้อมูล (type) · export · [บรรทัด 79](../../../../../frontend/src/types/record.ts#L79)

```ts
export type RecordSection = 'request' | 'inspection' | 'service' | 'customer'
```

ส่วนที่แก้ไขได้ในแผงรายละเอียด
