# `frontend/src/api/inspections.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/inspections.api.ts`](../../../../../frontend/src/api/inspections.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องงานตรวจทั้งหมด แบ่ง 4 กลุ่ม: Request / My Request / ปฏิทิน / รอบตรวจ (ยังไม่ทำ)
ตรงกับโมดูล inspection-occurrences ของ backend รูปแบบเดียวกับ auth.api.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/notification.ts`](../types/notification.ts.md)
- [`frontend/src/types/record.ts`](../types/record.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../components/calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../components/detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/home/index.tsx`](../pages/home/index.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../pages/my-request/index.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** รอบตรวจ + Request / งานตรวจ / My Request / ปฏิทิน (backend: โมดูล inspection-occurrences — เดิม records + calendar) */
```

คอมเมนต์บอกว่าไฟล์นี้รวมอะไรบ้าง และคู่กับโมดูลไหน

**บรรทัด 2**

```ts
import type { MaintenanceRecord, RecordSection } from '../types/record'
```

ดึงชนิดข้อมูล Request เต็ม และชื่อส่วนที่แก้ได้ (request / inspection / service / customer)

**บรรทัด 3**

```ts
import type { NotificationItem } from '../types/notification'
```

ดึงชนิดข้อมูลรายการแจ้งเตือน

**บรรทัด 4**

```ts
import type { RecordSummary } from '../types/record'
```

ดึงชนิดข้อมูล Request แบบย่อ (ใช้ในตารางและปฏิทิน)

**บรรทัด 5**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 7–8**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 10**

```ts
/* ---------- Request / งานตรวจ (เดิม records.api) ---------- */
```

คอมเมนต์หัวกลุ่ม Request

**บรรทัด 11**

```ts
/** ข้อมูลตอนสร้างรายการ */
```

คอมเมนต์

**บรรทัด 12–13**

```ts
export type RecordInput = Pick<MaintenanceRecord, 'deviceId' | 'date'> &
  Partial<Pick<MaintenanceRecord, 'service' | 'location' | 'description' | 'autoConfirmHours'>>
```

RecordInput = ข้อมูลตอนสร้าง Request: ต้องมีอุปกรณ์และวันที่ ส่วนบริการ ตำแหน่ง รายละเอียด และเวลายืนยันอัตโนมัติ (autoConfirmHours) ใส่หรือไม่ก็ได้

**บรรทัด 15–20**

```ts
/** รายการ All Requests */
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  if (env.useMock) return (await mock()).listRecords(filter)
  // TODO: GET /records?deviceId=&cat=
  return []
}
```

listRecords — รายการ Request ทั้งหมด กรองตามอุปกรณ์หรือหมวดได้: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 22–27**

```ts
/** รายละเอียดรายการ */
export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getRecord(id)
  // TODO: GET /records/:id
  return null
}
```

getRecord — Request 1 รายการตามรหัส: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 29–34**

```ts
/** รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ใช้ตอนเลือกอุปกรณ์โดยไม่ระบุรายการ) */
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getNearestRecord(deviceId)
  // TODO: GET /equipment/:id/records/nearest
  return null
}
```

getNearestRecord — Request ของอุปกรณ์นั้นที่วันที่ใกล้วันนี้ที่สุด (ใช้ตอนกดอุปกรณ์โดยยังไม่เลือกรายการ): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 36–41**

```ts
/** งานที่กำลังจะมาถึง (Home) */
export async function getUpcoming(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).getUpcoming()
  // TODO: GET /records/upcoming
  return []
}
```

getUpcoming — งานที่กำลังจะถึง (ตารางในหน้า Home): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 43–48**

```ts
/** เพิ่มรายการ — คืน id ของรายการใหม่ */
export async function createRecord(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createRecord(data)
  // TODO: POST /records
  return null
}
```

createRecord — สร้าง Request ใหม่ คืนรหัสรายการใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 50–54**

```ts
/** Edit ทีละส่วน (request / inspection / service / customer) */
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
  if (env.useMock) return (await mock()).updateRecordSection(id, section, data)
  // TODO: PATCH /records/:id/:section
}
```

updateRecordSection — บันทึกการแก้ไขทีละส่วนของแผงรายละเอียด (ระบุส่วน + ข้อมูลใหม่): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 56–61**

```ts
/** Duplicate เป็นวันใหม่ — คืน id ของรายการใหม่ */
export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  if (env.useMock) return (await mock()).duplicateRecord(id, date)
  // TODO: POST /records/:id/duplicate
  return null
}
```

duplicateRecord — คัดลอก Request ไปวันใหม่ คืนรหัสรายการใหม่: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 63–67**

```ts
/** Mark as Completed — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที */
export async function markCompleted(id: string): Promise<void> {
  if (env.useMock) return (await mock()).markCompleted(id)
  // TODO: POST /records/:id/complete
}
```

markCompleted — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต (POST /records/:id/complete)

**บรรทัด 69–73**

```ts
/** ช่างส่งงาน — สถานะเป็น รอการยืนยัน (รอ Admin ยืนยัน หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้) */
export async function submitForConfirmation(id: string): Promise<void> {
  if (env.useMock) return (await mock()).submitForConfirmation(id)
  // TODO: POST /records/:id/submit
}
```

submitForConfirmation — ช่างส่งงาน สถานะเป็น รอการยืนยัน (รอ Admin ยืนยัน หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 75–79**

```ts
/** Admin ยืนยันงานที่ รอการยืนยัน — สถานะเป็น เสร็จสิ้น */
export async function confirmRecord(id: string): Promise<void> {
  if (env.useMock) return (await mock()).confirmRecord(id)
  // TODO: POST /records/:id/confirm
}
```

confirmRecord — Admin ยืนยันงานที่ รอการยืนยัน ให้เป็น เสร็จสิ้น: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 81–85**

```ts
/** Admin ส่งงานกลับให้ช่างแก้ — สถานะกลับเป็น กำลังดำเนินการ */
export async function rejectRecord(id: string, note?: string): Promise<void> {
  if (env.useMock) return (await mock()).rejectRecord(id, note)
  // TODO: POST /records/:id/reject
}
```

rejectRecord — Admin ส่งงานกลับให้ช่างแก้ (สถานะกลับเป็น กำลังดำเนินการ) พร้อมหมายเหตุได้: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 87–92**

```ts
/** Export */
export async function exportRecord(id: string, format: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).exportRecord(id, format)
  // TODO: GET /records/:id/export?format=
  return null
}
```

exportRecord — ส่งออก Request เป็นไฟล์ตามรูปแบบที่เลือก (ผลเป็น Blob = ไฟล์): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 94–98**

```ts
/** Delete */
export async function deleteRecord(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteRecord(id)
  // TODO: DELETE /records/:id
}
```

deleteRecord — ลบ Request: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต

**บรรทัด 100**

```ts
/* ---------- My Request (เดิม my-requests.api) ---------- */
```

คอมเมนต์หัวกลุ่ม My Request

**บรรทัด 101–106**

```ts
/** Request ที่ตัวเองแจ้ง */
export async function listMyRequests(): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).listMyRequests()
  // TODO: GET /my-requests
  return []
}
```

listMyRequests — Request ที่ผู้ใช้คนนี้แจ้งเอง: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 108–113**

```ts
/** แจ้ง Request ใหม่ */
export async function createMyRequest(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createMyRequest(data)
  // TODO: POST /my-requests
  return null
}
```

createMyRequest — แจ้ง Request ใหม่จากหน้า My Request: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 115**

```ts
/* ---------- ปฏิทิน (เดิม calendar.api) ---------- */
```

คอมเมนต์หัวกลุ่มปฏิทิน

**บรรทัด 116–121**

```ts
/** ปฏิทินรายเดือน (month = 1-12) — คืนรายการทั้งเดือน */
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarMonth(year, month, deviceId)
  // TODO: GET /calendar?year=&month=&deviceId=
  return []
}
```

getCalendarMonth — งานทั้งเดือน (ปี, เดือน 1-12, เฉพาะอุปกรณ์ก็ได้) ใช้วาดจุดในปฏิทิน: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 123–128**

```ts
/** รายการในวันนั้น */
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarDay(date, deviceId)
  // TODO: GET /calendar/:date?deviceId=
  return []
}
```

getCalendarDay — งานในวันที่เลือก: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 130**

```ts
/* ---------- รอบตรวจ (ตาม architecture — ยังไม่ทำ) ---------- */
```

คอมเมนต์หัวกลุ่มรอบตรวจตาม architecture — ทุกฟังก์ชันด้านล่างยังไม่ได้ทำ (มีแค่ชื่อกับ TODO) และยังไม่มีหน้าไหนเรียกใช้

**บรรทัด 131–134**

```ts
/** รอบตรวจ */
export function listOccurrences(query?: unknown) {
  // TODO
}
```

listOccurrences — รายการรอบตรวจ

**บรรทัด 136–139**

```ts
/** รายละเอียด */
export function getOccurrence(id: string) {
  // TODO
}
```

getOccurrence — รายละเอียดรอบตรวจ 1 รอบ

**บรรทัด 141–144**

```ts
/** มอบหมาย */
export function assignOccurrence(id: string, userId: string) {
  // TODO
}
```

assignOccurrence — มอบหมายรอบตรวจให้ช่าง

**บรรทัด 146–149**

```ts
/** เริ่มตรวจ */
export function startOccurrence(id: string) {
  // TODO
}
```

startOccurrence — เริ่มตรวจ

**บรรทัด 151–154**

```ts
/** บันทึกผล */
export function saveResult(id: string, data: unknown) {
  // TODO
}
```

saveResult — บันทึกผลตรวจ (ผ่าน/ไม่ผ่าน ทีละหัวข้อ)

**บรรทัด 156–159**

```ts
/** ส่งผลตรวจ (สถานะเป็น รออนุมัติ) */
export function completeOccurrence(id: string) {
  // TODO
}
```

completeOccurrence — ส่งผลตรวจ สถานะจะเป็น "รออนุมัติ" จนกว่า Admin จะอนุมัติ

**บรรทัด 161–164**

```ts
/** Technician ขอเลื่อนกำหนด — รอ Admin อนุมัติ */
export function requestReschedule(id: string, date: string, reason: string) {
  // TODO: POST /inspection-occurrences/:id/schedule-change-requests { type: POSTPONE }
}
```

requestReschedule — ช่างขอเลื่อนวันตรวจ พร้อมวันใหม่และเหตุผล (รอ Admin อนุมัติ)

**บรรทัด 166–169**

```ts
/** Technician ขอข้ามรอบ — รอ Admin อนุมัติ */
export function requestSkip(id: string, reason: string) {
  // TODO: POST /inspection-occurrences/:id/schedule-change-requests { type: SKIP }
}
```

requestSkip — ช่างขอข้ามรอบตรวจนี้ พร้อมเหตุผล (รอ Admin อนุมัติ)

**บรรทัด 171–174**

```ts
/** Admin อนุมัติ / ไม่อนุมัติ คำขอเลื่อน-ข้ามรอบ */
export function decideScheduleChange(requestId: string, approve: boolean, note?: string) {
  // TODO: POST /schedule-change-requests/:id/approve | /reject
}
```

decideScheduleChange — Admin อนุมัติหรือไม่อนุมัติคำขอเลื่อน/ข้ามรอบ (approve = true/false) พร้อมหมายเหตุ

**บรรทัด 176–179**

```ts
/** Admin อนุมัติ / ไม่อนุมัติ ผลตรวจ */
export function decideResult(id: string, approve: boolean, note?: string) {
  // TODO: POST /inspection-occurrences/:id/result/approve | /reject
}
```

decideResult — Admin อนุมัติหรือไม่อนุมัติผลตรวจ
