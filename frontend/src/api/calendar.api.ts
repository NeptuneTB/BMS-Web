import type { RecordSummary } from '../types/record'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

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
