import { env } from '../config/env'
import { realBackendOnly } from './mock'
import { del, download, get, patch, upload } from './client'

export type ReportFormat = 'pdf' | 'xlsx'

/** ดาวน์โหลดไฟล์รายงาน (ชื่อไฟล์จาก header ของ backend) */
async function fetchReport(path: string, query: Record<string, string | number | undefined>) {
  if (env.useMock) return realBackendOnly<Blob>()
  const b = await download(path, query)
  if (!b) throw new Error('ไม่พบข้อมูล')
  return b
}

/** สรุปงานประจำเดือน (month = 1-12) */
export const exportMonthlyReport = (year: number, month: number, format: ReportFormat) =>
  fetchReport('/reports/monthly', { year, month, format })

/** ประวัติบำรุงรักษาของอุปกรณ์ (from / to = YYYY-MM-DD, ไม่ระบุ = ย้อนหลัง 1 ปี) */
export const exportEquipmentReport = (deviceId: string, from: string, to: string, format: ReportFormat) =>
  fetchReport(`/reports/equipment/${encodeURIComponent(deviceId)}`, { from, to, format })

/** หมวดหลักของรายงานที่เก็บไว้ (ชุดเดียวกับหมวดอุปกรณ์) */
export type StoredReportCat = 'ups' | 'battery' | 'chiller' | 'electrical'

/** ไฟล์รายงานที่เก็บไว้ 1 รายการ — uploadedAt = วันเวลาที่อัปโหลดจริง, updatedAt = แก้ไขล่าสุด (เปลี่ยนชื่อ / ทับไฟล์) */
export interface StoredReport {
  id: string
  cat: StoredReportCat
  format: ReportFormat
  name: string
  size: number
  uploadedBy: string
  uploadedAt: string
  updatedAt: string
}

/** ประวัติการอัปโหลดของหมวด (ล่าสุดก่อน) — before = nextBefore ของหน้าก่อนหน้า */
export interface StoredHistoryPage {
  items: StoredReport[]
  nextBefore: string | null
}

const FILES = '/reports/stored/files'

/** อัปโหลดไฟล์รายงาน (.pdf / .xlsx) เก็บลง storage — วันเวลา = ตอนอัปโหลดจริง */
export async function uploadStoredReport(cat: StoredReportCat, file: File): Promise<StoredReport> {
  if (env.useMock) return realBackendOnly<StoredReport>()
  return upload<StoredReport>(`/reports/stored/${cat}`, file)
}

export async function listStoredHistory(cat: StoredReportCat, before?: string): Promise<StoredHistoryPage> {
  if (env.useMock) return { items: [], nextBefore: null }
  return get<StoredHistoryPage>('/reports/stored/history', { cat, limit: 20, before })
}

/** ดาวน์โหลดไฟล์ที่เก็บไว้ */
export async function downloadStoredReport(id: string): Promise<Blob> {
  if (env.useMock) return realBackendOnly<Blob>()
  const b = await download(`${FILES}/${id}`)
  if (!b) throw new Error('ไม่พบไฟล์รายงาน')
  return b
}

/** แก้ชื่อไฟล์ (ระบบคงนามสกุลเดิมให้) */
export async function renameStoredReport(id: string, name: string): Promise<StoredReport> {
  if (env.useMock) return realBackendOnly<StoredReport>()
  return patch<StoredReport>(`${FILES}/${id}`, { name })
}

/** อัปโหลดไฟล์ทับของเดิม (ไฟล์เก่าถูกลบ วันเวลาอัปโหลดเดิมคงไว้) */
export async function replaceStoredReport(id: string, file: File): Promise<StoredReport> {
  if (env.useMock) return realBackendOnly<StoredReport>()
  return upload<StoredReport>(`${FILES}/${id}/replace`, file)
}

/** ลบรายงานถาวร (แถว + ไฟล์บน NAS) */
export async function deleteStoredReport(id: string): Promise<void> {
  if (env.useMock) return realBackendOnly<void>()
  await del(`${FILES}/${id}`)
}
