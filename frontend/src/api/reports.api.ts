import { env } from '../config/env'
import { realBackendOnly } from './mock'
import { download } from './client'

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
