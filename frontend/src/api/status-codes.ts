/** แปลงรหัสสถานะของ backend <-> ข้อความภาษาไทยที่หน้าเว็บใช้ (type ใน src/types ใช้ภาษาไทยโดยตรง) */
import type { RecordStatus } from '../types/record'

export type RecordStatusCode = 'PENDING' | 'IN_PROGRESS' | 'PENDING_CONFIRMATION' | 'COMPLETED' | 'CANCELLED'

const TO_THAI: Record<RecordStatusCode, RecordStatus> = {
  PENDING: 'รอดำเนินการ',
  IN_PROGRESS: 'กำลังดำเนินการ',
  PENDING_CONFIRMATION: 'รอการยืนยัน',
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
}
const TO_CODE = Object.fromEntries(Object.entries(TO_THAI).map(([k, v]) => [v, k])) as Record<RecordStatus, RecordStatusCode>

export const statusToThai = (code: RecordStatusCode): RecordStatus => TO_THAI[code] ?? (code as unknown as RecordStatus)
export const statusToCode = (s: RecordStatus): RecordStatusCode => TO_CODE[s]

/** แปลง field status ของ object ที่มาจาก backend */
export const withThaiStatus = <T extends { status: unknown }>(o: T) => ({ ...o, status: statusToThai(o.status as RecordStatusCode) })
