/** รอบตรวจ + Request / งานตรวจ / My Request / ปฏิทิน (backend: โมดูล inspection-occurrences — เดิม records + calendar) */
import type { Device } from '../types/device'
import type { MaintenanceRecord, RecordSection, RecurrenceUnit, ScheduleChange } from '../types/record'
import type { NotificationItem } from '../types/notification'
import type { RecordSummary } from '../types/record'
import { env } from '../config/env'
import { mock, realBackendOnly } from './mock'
import { download, get, HttpError, patch, post, del } from './client'
import { attachmentUrl } from './attachments.api'
import { statusToCode, withThaiStatus } from './status-codes'

/** แปลงรายการจาก backend: สถานะเป็นภาษาไทย + URL ไฟล์แนบ */
function fromApi(r: MaintenanceRecord): MaintenanceRecord {
  const url = (a: MaintenanceRecord['images'][number]) => ({ ...a, url: attachmentUrl(r.id, a.id) })
  return { ...withThaiStatus(r), images: r.images.map(url), files: r.files.map(url) }
}

/** 404 = ไม่พบ -> null */
async function orNull<T>(p: Promise<T>): Promise<T | null> {
  try {
    return await p
  } catch (e) {
    if (e instanceof HttpError && e.status === 404) return null
    throw e
  }
}

/* ---------- Request / งานตรวจ (เดิม records.api) ---------- */
/** ข้อมูลตอนสร้างรายการ */
export type RecordInput = Pick<MaintenanceRecord, 'deviceId' | 'date'> &
  Partial<Pick<MaintenanceRecord, 'service' | 'location' | 'description' | 'autoConfirmHours'>> & {
    /** รอบตรวจ (ไม่ส่ง = ไม่มีรอบ) */
    recurrenceUnit?: RecurrenceUnit | null
    recurrenceInterval?: number | null
  }

/** รายการ All Requests */
export async function listRecords(filter?: { deviceId?: string; cat?: string }): Promise<MaintenanceRecord[]> {
  if (env.useMock) return (await mock()).listRecords(filter)
  return (await get<MaintenanceRecord[]>('/records', filter)).map(fromApi)
}

/** รายละเอียดรายการ */
export async function getRecord(id: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getRecord(id)
  const r = await orNull(get<MaintenanceRecord>(`/records/${id}`))
  return r && fromApi(r)
}

/** รายการที่ใกล้วันนี้ที่สุดของอุปกรณ์ (ใช้ตอนเลือกอุปกรณ์โดยไม่ระบุรายการ) */
export async function getNearestRecord(deviceId: string): Promise<MaintenanceRecord | null> {
  if (env.useMock) return (await mock()).getNearestRecord(deviceId)
  const r = await get<MaintenanceRecord | null>(`/records/nearest/${deviceId}`)
  return r && fromApi(r)
}

/** งานที่กำลังจะมาถึง (Home) */
export async function getUpcoming(): Promise<NotificationItem[]> {
  if (env.useMock) return (await mock()).getUpcoming()
  return (await get<NotificationItem[]>('/records/upcoming')).map(withThaiStatus)
}

/** เพิ่มรายการ — คืน id ของรายการใหม่ */
export async function createRecord(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createRecord(data)
  return (await post<{ id: string }>('/records', data)).id
}

/** Edit ทีละส่วน (request / inspection / service / customer) */
export async function updateRecordSection(id: string, section: RecordSection, data: unknown): Promise<void> {
  if (env.useMock) return (await mock()).updateRecordSection(id, section, data)
  let body = data
  if (section === 'request') {
    const p = data as Partial<MaintenanceRecord>
    body = { ...p, ...(p.status ? { status: statusToCode(p.status) } : {}) }
  }
  await patch(`/records/${id}/${section}`, body)
}

/** Duplicate เป็นวันใหม่ — คืน id ของรายการใหม่ */
export async function duplicateRecord(id: string, date: string): Promise<string | null> {
  if (env.useMock) return (await mock()).duplicateRecord(id, date)
  return (await post<{ id: string }>(`/records/${id}/duplicate`, { date })).id
}

/** Mark as Completed — Admin ปิดงานเป็น เสร็จสิ้น ได้ทันที */
export async function markCompleted(id: string): Promise<void> {
  if (env.useMock) return (await mock()).markCompleted(id)
  await post(`/records/${id}/complete`)
}

/** ช่างส่งงาน — สถานะเป็น รอการยืนยัน (รอ Admin ยืนยัน หรือยืนยันอัตโนมัติตามเวลาที่ตั้งไว้) */
export async function submitForConfirmation(id: string): Promise<void> {
  if (env.useMock) return (await mock()).submitForConfirmation(id)
  await post(`/records/${id}/submit`)
}

/** Admin ยืนยันงานที่ รอการยืนยัน — สถานะเป็น เสร็จสิ้น */
export async function confirmRecord(id: string): Promise<void> {
  if (env.useMock) return (await mock()).confirmRecord(id)
  await post(`/records/${id}/confirm`)
}

/** Admin ส่งงานกลับให้ช่างแก้ — สถานะกลับเป็น กำลังดำเนินการ */
export async function rejectRecord(id: string, note?: string): Promise<void> {
  if (env.useMock) return (await mock()).rejectRecord(id, note)
  await post(`/records/${id}/reject`, { note })
}

/** Export */
export async function exportRecord(id: string, format: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).exportRecord(id, format)
  void format // ตอนนี้ส่งออกเป็น JSON อย่างเดียว
  return download(`/records/${id}/export`)
}

/** Delete */
export async function deleteRecord(id: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteRecord(id)
  await del(`/records/${id}`)
}

/* ---------- My Request (เดิม my-requests.api) ---------- */
/** Request ที่ตัวเองแจ้ง */
export async function listMyRequests(): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).listMyRequests()
  return (await get<RecordSummary[]>('/my-requests')).map(withThaiStatus)
}

/** แจ้ง Request ใหม่ */
export async function createMyRequest(data: RecordInput): Promise<string | null> {
  if (env.useMock) return (await mock()).createMyRequest(data)
  return (await post<{ id: string }>('/my-requests', data)).id
}

/* ---------- ปฏิทิน (เดิม calendar.api) ---------- */
/** ปฏิทินรายเดือน (month = 1-12) — คืนรายการทั้งเดือน */
export async function getCalendarMonth(year: number, month: number, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarMonth(year, month, deviceId)
  return (await get<RecordSummary[]>('/calendar', { year, month, deviceId })).map(withThaiStatus)
}

/** รายการในวันนั้น */
export async function getCalendarDay(date: string, deviceId?: string): Promise<RecordSummary[]> {
  if (env.useMock) return (await mock()).getCalendarDay(date, deviceId)
  return (await get<RecordSummary[]>(`/calendar/${date}`, { deviceId })).map(withThaiStatus)
}

/* ---------- คำขอเลื่อน / ข้ามรอบ ---------- */
/** ประวัติคำขอของรายการ */
export async function listScheduleChanges(recordId: string): Promise<ScheduleChange[]> {
  if (env.useMock) return []
  return get<ScheduleChange[]>(`/records/${recordId}/schedule-changes`)
}

/** คำขอทั้งหมด (?status=) พร้อมอุปกรณ์ — หน้ารออนุมัติ */
export async function listAllScheduleChanges(status?: ScheduleChange['status']): Promise<ScheduleChangeWithDevice[]> {
  if (env.useMock) return realBackendOnly()
  return get<ScheduleChangeWithDevice[]>('/schedule-changes', { status })
}

/** ยื่นคำขอเลื่อน / ข้ามรอบ (ผู้มีสิทธิ์อนุมัติยื่นเอง = อนุมัติทันที) */
export async function requestScheduleChange(recordId: string, data: { type: ScheduleChange['type']; toDate?: string; reason: string }): Promise<ScheduleChange> {
  if (env.useMock) return realBackendOnly()
  return post<ScheduleChange>(`/records/${recordId}/schedule-changes`, data)
}

/** อนุมัติ / ปฏิเสธคำขอ */
export async function reviewScheduleChange(id: string, approve: boolean, note?: string): Promise<ScheduleChange> {
  if (env.useMock) return realBackendOnly()
  return post<ScheduleChange>(`/schedule-changes/${id}/${approve ? 'approve' : 'reject'}`, { note })
}

export type ScheduleChangeWithDevice = ScheduleChange & { requestDate: string; device: Device }
