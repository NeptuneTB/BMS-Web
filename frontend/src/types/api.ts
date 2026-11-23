/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามรูปแบบคำตอบกลางจาก backend เช่น รายการแบบแบ่งหน้า และรูปแบบ error
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
/** response รายการแบบแบ่งหน้า */
export interface Paginated<T> {
  data: T[]
  meta: { page: number; pageSize: number; total: number }
}

/** query มาตรฐาน */
export interface ListQuery {
  page?: number
  pageSize?: number
  sort?: string
  order?: 'asc' | 'desc'
  q?: string
}

/** error กลางจาก backend */
export interface ApiError {
  statusCode: number
  code: string
  message: string
  details?: unknown
  requestId?: string
}
