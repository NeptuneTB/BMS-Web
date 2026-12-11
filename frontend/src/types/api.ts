/** error กลางจาก backend */
export interface ApiError {
  statusCode: number
  code: string
  message: string
  details?: unknown
  requestId?: string
}
