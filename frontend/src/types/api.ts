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
