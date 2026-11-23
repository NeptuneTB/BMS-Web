/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันเรื่องงานตรวจทั้งหมด: Request (สร้าง/ดู/แก้/คัดลอก/ลบ) งานที่ใกล้ถึงกำหนด My Request ปฏิทิน
 *   และรอบตรวจ/การขออนุมัติ (ยังเป็น TODO) — เชื่อมกับโมดูล inspection-occurrences ของ backend
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - mocks/handlers.ts
 *   - types/notification.ts
 *   - types/record.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/calendar/CalendarModal.tsx
 *   - components/detail/DetailPanel.tsx
 *   - components/detail/DuplicateDialog.tsx
 *   - components/detail/MoreMenu.tsx
 *   - mocks/handlers.ts
 *   - pages/home/index.tsx
 *   - pages/my-request/AddRequestForm.tsx
 *   - pages/my-request/index.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** รอบตรวจ + Request / งานตรวจ / My Request / ปฏิทิน (backend: โมดูล inspection-occurrences — เดิม records + calendar) */
import type { MaintenanceRecord, RecordSection } from '../types/record'
import type { NotificationItem } from '../types/notification'
import type { RecordSummary } from '../types/record'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/* ---------- Request / งานตรวจ (เดิม records.api) ---------- */
/** ข้อมูลตอนสร้างรายการ */
export type RecordInput = Pick<MaintenanceRecord, 'deviceId' | 'date'> & Partial<Pick<MaintenanceRecord, 'service' | 'location' | 'description'>>

/** รายการ All Requests */
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  if (env.useMock) return (await mock()).listRecords(filter)
  // TODO: GET /records?deviceId=&cat=
  return []
}

/** รายละเอียดรายการ */
export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getRecord(id)
  // TODO: GET /records/:id
  return null
}

/** รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ใช้ตอนเลือกอุปกรณ์โดยไม่ระบุรายการ) */
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getNearestRecord(deviceId)
  // TODO: GET /equipment/:id/records/nearest
  return null
}

/** งานที่กำลังจะมาถึง (Home) */
export async function getUpcoming(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).getUpcoming()
  // TODO: GET /records/upcoming
  return []
}

/** เพิ่มรายการ — คืน id ของรายการใหม่ */
export async function createRecord(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createRecord(data)
  // TODO: POST /records
  return null
}

/** Edit ทีละส่วน (request / inspection / service / customer) */
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
  if (env.useMock) return (await mock()).updateRecordSection(id, section, data)
  // TODO: PATCH /records/:id/:section
}

/** Duplicate เป็นวันใหม่ — คืน id ของรายการใหม่ */
export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  if (env.useMock) return (await mock()).duplicateRecord(id, date)
  // TODO: POST /records/:id/duplicate
  return null
}

/** Mark as Completed */
export async function markCompleted(id: string): Promise<void> {
  if (env.useMock) return (await mock()).markCompleted(id)
  // TODO: POST /records/:id/complete
}

/** Export */
export async function exportRecord(id: string, format: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).exportRecord(id, format)
  // TODO: GET /records/:id/export?format=
  return null
}

/** Delete */
export async function deleteRecord(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteRecord(id)
  // TODO: DELETE /records/:id
}

/* ---------- My Request (เดิม my-requests.api) ---------- */
/** Request ที่ตัวเองแจ้ง */
export async function listMyRequests(): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).listMyRequests()
  // TODO: GET /my-requests
  return []
}

/** แจ้ง Request ใหม่ */
export async function createMyRequest(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createMyRequest(data)
  // TODO: POST /my-requests
  return null
}

/* ---------- ปฏิทิน (เดิม calendar.api) ---------- */
/** ปฏิทินรายเดือน (month = 1-12) — คืนรายการทั้งเดือน */
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarMonth(year, month, deviceId)
  // TODO: GET /calendar?year=&month=&deviceId=
  return []
}

/** รายการในวันนั้น */
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarDay(date, deviceId)
  // TODO: GET /calendar/:date?deviceId=
  return []
}

/* ---------- รอบตรวจ (ตาม architecture — ยังไม่ทำ) ---------- */
/** รอบตรวจ */
export function listOccurrences(query?: unknown) {
  // TODO
}

/** รายละเอียด */
export function getOccurrence(id: string) {
  // TODO
}

/** มอบหมาย */
export function assignOccurrence(id: string, userId: string) {
  // TODO
}

/** เริ่มตรวจ */
export function startOccurrence(id: string) {
  // TODO
}

/** บันทึกผล */
export function saveResult(id: string, data: unknown) {
  // TODO
}

/** ส่งผลตรวจ (สถานะเป็น รออนุมัติ) */
export function completeOccurrence(id: string) {
  // TODO
}

/** Technician ขอเลื่อนกำหนด — รอ Admin อนุมัติ */
export function requestReschedule(id: string, date: string, reason: string) {
  // TODO: POST /inspection-occurrences/:id/schedule-change-requests { type: POSTPONE }
}

/** Technician ขอข้ามรอบ — รอ Admin อนุมัติ */
export function requestSkip(id: string, reason: string) {
  // TODO: POST /inspection-occurrences/:id/schedule-change-requests { type: SKIP }
}

/** Admin อนุมัติ / ไม่อนุมัติ คำขอเลื่อน-ข้ามรอบ */
export function decideScheduleChange(requestId: string, approve: boolean, note?: string) {
  // TODO: POST /schedule-change-requests/:id/approve | /reject
}

/** Admin อนุมัติ / ไม่อนุมัติ ผลตรวจ */
export function decideResult(id: string, approve: boolean, note?: string) {
  // TODO: POST /inspection-occurrences/:id/result/approve | /reject
}
