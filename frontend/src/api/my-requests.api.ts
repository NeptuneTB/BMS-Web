import type { RecordSummary } from '../types/record'
import type { RecordInput } from './records.api'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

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
