import { env } from '../config/env'
import type { ApiError } from '../types/api'

/*
 * ตัวเรียก backend จริง (ใช้เมื่อ VITE_USE_MOCK=false)
 * - ล็อกอินเก็บเป็น cookie HttpOnly ที่ backend ตั้งให้ — หน้าเว็บไม่เห็น/ไม่เก็บ token เอง (ห้ามมี secret ฝั่ง browser)
 * - error จาก backend มีข้อความภาษาไทยใน message — โยนเป็น HttpError ให้หน้าเว็บแสดง
 */

/** error จาก backend (status = HTTP status code) */
export class HttpError extends Error {
  readonly status: number
  readonly body: ApiError | null
  constructor(status: number, body: ApiError | null) {
    super(body?.message || `เกิดข้อผิดพลาด (${status})`)
    this.status = status
    this.body = body
  }
}

/** ต่อ path กับ VITE_API_URL — query ที่เป็น undefined / '' ไม่ใส่ */
export function apiUrl(path: string, query?: Record<string, string | number | undefined>) {
  const qs = new URLSearchParams()
  for (const [k, v] of Object.entries(query ?? {})) if (v !== undefined && v !== '') qs.set(k, String(v))
  const q = qs.toString()
  return `${env.apiUrl}${path}${q ? `?${q}` : ''}`
}

/** เรียก API — คืน JSON (ไม่มีเนื้อหา = null) */
export async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  query?: Record<string, string | number | undefined>,
): Promise<T> {
  const isForm = body instanceof FormData
  let res: Response
  try {
    res = await fetch(apiUrl(path, query), {
      method,
      credentials: 'same-origin',
      headers: body === undefined || isForm ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    })
  } catch {
    throw new HttpError(0, { statusCode: 0, code: 'NETWORK', message: 'เชื่อมต่อ server ไม่ได้ กรุณาลองใหม่' })
  }
  const text = await res.text()
  const data = text ? (JSON.parse(text) as unknown) : null
  if (!res.ok) throw new HttpError(res.status, data as ApiError | null)
  return data as T
}

export const get = <T>(path: string, query?: Record<string, string | number | undefined>) => request<T>('GET', path, undefined, query)
export const post = <T = void>(path: string, body?: unknown) => request<T>('POST', path, body ?? {})
export const patch = <T = void>(path: string, body?: unknown) => request<T>('PATCH', path, body ?? {})
export const del = <T = void>(path: string) => request<T>('DELETE', path)

/** อัปโหลดไฟล์ (multipart field "file") */
export function upload<T>(path: string, file: Blob, name?: string) {
  const fd = new FormData()
  fd.append('file', file, name ?? (file instanceof File ? file.name : 'file'))
  return request<T>('POST', path, fd)
}

/** ดาวน์โหลดไฟล์เป็น Blob (ไม่พบ = null) */
export async function download(path: string, query?: Record<string, string | number | undefined>): Promise<Blob | null> {
  const res = await fetch(apiUrl(path, query), { credentials: 'same-origin' })
  if (res.status === 404) return null
  if (!res.ok) {
    const text = await res.text()
    throw new HttpError(res.status, text ? (JSON.parse(text) as ApiError) : null)
  }
  return res.blob()
}
