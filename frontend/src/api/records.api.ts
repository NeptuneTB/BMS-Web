import type { NotificationItem } from '../types/notification'
import type { MaintenanceRecord, RecordSection } from '../types/record'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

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
