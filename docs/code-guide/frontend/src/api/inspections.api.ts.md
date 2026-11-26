# `frontend/src/api/inspections.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/inspections.api.ts`](../../../../../frontend/src/api/inspections.api.ts) · 169 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API ของ Request: รายการ รายละเอียด เพิ่ม แก้ เปลี่ยนสถานะ ส่งงาน / ยืนยัน Duplicate ลบ ปฏิทิน งานที่กำลังจะมาถึง และคำขอเลื่อน/ข้ามรอบ — แปลงสถานะเป็นภาษาไทย

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](../types/device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](../types/record.ts.md) — `MaintenanceRecord`, `RecordSection`, `RecurrenceUnit`, `ScheduleChange`, `RecordSummary`
- [`frontend/src/types/notification.ts`](../types/notification.ts.md) — `NotificationItem`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`, `realBackendOnly`
- [`frontend/src/api/client.ts`](client.ts.md) — `download`, `get`, `HttpError`, `patch`, `post`, `del`
- [`frontend/src/api/attachments.api.ts`](attachments.api.ts.md) — `attachmentUrl`
- [`frontend/src/api/status-codes.ts`](status-codes.ts.md) — `statusToCode`, `withThaiStatus`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../components/detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../pages/schedule-changes/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `fromApi`

ฟังก์ชัน · [บรรทัด 12](../../../../../frontend/src/api/inspections.api.ts#L12)

```ts
function fromApi(r: MaintenanceRecord): MaintenanceRecord
```

แปลงรายการจาก backend: สถานะเป็นภาษาไทย + URL ไฟล์แนบ

#### `fromApi › url`

ฟังก์ชันย่อย · [บรรทัด 13](../../../../../frontend/src/api/inspections.api.ts#L13)

```ts
const url = (a: MaintenanceRecord['images'][number]) => ({ ...a, url: attachmentUrl(r.id, a.id) })
```

### `orNull`

ฟังก์ชัน · [บรรทัด 18](../../../../../frontend/src/api/inspections.api.ts#L18)

```ts
async function orNull<T>(p: Promise<T>): Promise<T | null>
```

404 = ไม่พบ -> null

### `RecordInput`

ชนิดข้อมูล (type) · export · [บรรทัด 28](../../../../../frontend/src/api/inspections.api.ts#L28)

```ts
export type RecordInput = Pick<MaintenanceRecord, 'deviceId' | 'date'> &
```

ข้อมูลตอนสร้างรายการ

### `listRecords`

ฟังก์ชัน · export · [บรรทัด 35](../../../../../frontend/src/api/inspections.api.ts#L35)

```ts
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]>
```

รายการ All Requests

### `getRecord`

ฟังก์ชัน · export · [บรรทัด 41](../../../../../frontend/src/api/inspections.api.ts#L41)

```ts
export async function getRecord(id: string): Promise<MaintenanceRecord | null>
```

รายละเอียดรายการ

### `getNearestRecord`

ฟังก์ชัน · export · [บรรทัด 48](../../../../../frontend/src/api/inspections.api.ts#L48)

```ts
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null>
```

รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ใช้ตอนเลือกอุปกรณ์โดยไม่ระบุรายการ)

### `getUpcoming`

ฟังก์ชัน · export · [บรรทัด 55](../../../../../frontend/src/api/inspections.api.ts#L55)

```ts
export async function getUpcoming(): Promise<NotificationItem[]>
```

งานที่กำลังจะมาถึง (Home)

### `createRecord`

ฟังก์ชัน · export · [บรรทัด 61](../../../../../frontend/src/api/inspections.api.ts#L61)

```ts
export async function createRecord(data: RecordInput): Promise<string | null>
```

เพิ่มรายการ — คืน id ของรายการใหม่

### `updateRecordSection`

ฟังก์ชัน · export · [บรรทัด 67](../../../../../frontend/src/api/inspections.api.ts#L67)

```ts
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void>
```

Edit ทีละส่วน (request / inspection / service / customer)

### `duplicateRecord`

ฟังก์ชัน · export · [บรรทัด 78](../../../../../frontend/src/api/inspections.api.ts#L78)

```ts
export async function duplicateRecord(id: string, date: string): Promise<string | null>
```

Duplicate เป็นวันใหม่ — คืน id ของรายการใหม่

### `markCompleted`

ฟังก์ชัน · export · [บรรทัด 84](../../../../../frontend/src/api/inspections.api.ts#L84)

```ts
export async function markCompleted(id: string): Promise<void>
```

Mark as Completed — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที

### `submitForConfirmation`

ฟังก์ชัน · export · [บรรทัด 90](../../../../../frontend/src/api/inspections.api.ts#L90)

```ts
export async function submitForConfirmation(id: string): Promise<void>
```

ช่างส่งงาน — สถานะเป็น รอการยืนยัน (รอ Admin ยืนยัน หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้)

### `confirmRecord`

ฟังก์ชัน · export · [บรรทัด 96](../../../../../frontend/src/api/inspections.api.ts#L96)

```ts
export async function confirmRecord(id: string): Promise<void>
```

Admin ยืนยันงานที่ รอการยืนยัน — สถานะเป็น เสร็จสิ้น

### `rejectRecord`

ฟังก์ชัน · export · [บรรทัด 102](../../../../../frontend/src/api/inspections.api.ts#L102)

```ts
export async function rejectRecord(id: string, note?: string): Promise<void>
```

Admin ส่งงานกลับให้ช่างแก้ — สถานะกลับเป็น กำลังดำเนินการ

### `exportRecord`

ฟังก์ชัน · export · [บรรทัด 108](../../../../../frontend/src/api/inspections.api.ts#L108)

```ts
export async function exportRecord(id: string, format: string): Promise<Blob | null>
```

Export

### `deleteRecord`

ฟังก์ชัน · export · [บรรทัด 115](../../../../../frontend/src/api/inspections.api.ts#L115)

```ts
export async function deleteRecord(id: string): Promise<void>
```

Delete

### `listMyRequests`

ฟังก์ชัน · export · [บรรทัด 121](../../../../../frontend/src/api/inspections.api.ts#L121)

```ts
export async function listMyRequests(): Promise<RecordSummary[]>
```

Request ที่ตัวเองแจ้ง

### `createMyRequest`

ฟังก์ชัน · export · [บรรทัด 127](../../../../../frontend/src/api/inspections.api.ts#L127)

```ts
export async function createMyRequest(data: RecordInput): Promise<string | null>
```

แจ้ง Request ใหม่

### `getCalendarMonth`

ฟังก์ชัน · export · [บรรทัด 133](../../../../../frontend/src/api/inspections.api.ts#L133)

```ts
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]>
```

ปฏิทินรายเดือน (month = 1-12) — คืนรายการทั้งเดือน

### `getCalendarDay`

ฟังก์ชัน · export · [บรรทัด 139](../../../../../frontend/src/api/inspections.api.ts#L139)

```ts
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]>
```

รายการในวันนั้น

### `listScheduleChanges`

ฟังก์ชัน · export · [บรรทัด 145](../../../../../frontend/src/api/inspections.api.ts#L145)

```ts
export async function listScheduleChanges(recordId: string): Promise<ScheduleChange[]>
```

ประวัติคำขอของรายการ

### `listAllScheduleChanges`

ฟังก์ชัน · export · [บรรทัด 151](../../../../../frontend/src/api/inspections.api.ts#L151)

```ts
export async function listAllScheduleChanges(status?: ScheduleChange['status']): Promise<ScheduleChangeWithDevice[]>
```

คำขอทั้งหมด (?status=) พร้อมอุปกรณ์ — หน้ารออนุมัติ

### `requestScheduleChange`

ฟังก์ชัน · export · [บรรทัด 157](../../../../../frontend/src/api/inspections.api.ts#L157)

```ts
export async function requestScheduleChange(recordId: string, data: { type: ScheduleChange['type']; toDate?: string; reason: string }): Promise<ScheduleChange>
```

ยื่นคำขอเลื่อน / ข้ามรอบ (ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที)

### `reviewScheduleChange`

ฟังก์ชัน · export · [บรรทัด 163](../../../../../frontend/src/api/inspections.api.ts#L163)

```ts
export async function reviewScheduleChange(id: string, approve: boolean, note?: string): Promise<ScheduleChange>
```

อนุมัติ / ปฏิเสธคำขอ

### `ScheduleChangeWithDevice`

ชนิดข้อมูล (type) · export · [บรรทัด 168](../../../../../frontend/src/api/inspections.api.ts#L168)

```ts
export type ScheduleChangeWithDevice = ScheduleChange & { requestDate: string; device: Device }
```
