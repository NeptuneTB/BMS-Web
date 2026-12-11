import { env } from '../config/env'
import type { ApiError } from '../types/api'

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

/** ข้อความไทยตาม HTTP status — ใช้เมื่อ response ไม่ใช่ JSON (เช่น หน้า HTML ของ nginx ตอน 413 / 429 / 502) */
const STATUS_MESSAGE: Record<number, string> = {
  413: 'ไฟล์หรือข้อมูลที่ส่งมีขนาดใหญ่เกินไป',
  429: 'ส่งคำขอถี่เกินไป กรุณารอสักครู่แล้วลองใหม่',
  502: 'ระบบยังไม่พร้อมใช้งาน กรุณาลองใหม่อีกครั้ง',
  503: 'ระบบยังไม่พร้อมใช้งาน กรุณาลองใหม่อีกครั้ง',
  504: 'ระบบตอบกลับช้าเกินไป กรุณาลองใหม่อีกครั้ง',
}

/** แปลง response เป็น JSON — ถ้าไม่ใช่ JSON: คืน null เมื่อ ok, หรือสร้าง error ภาษาไทยตาม status เมื่อไม่ ok */
function parseBody(text: string, status: number, ok: boolean): unknown {
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    if (ok) return null
    const message = STATUS_MESSAGE[status] ?? `เกิดข้อผิดพลาด (${status})`
    return { statusCode: status, code: 'NON_JSON', message } satisfies ApiError
  }
}

/** ถูกเรียกเมื่อ API ตอบ 401 ขณะใช้งาน (session หมดอายุ / ถูกเพิกถอน) — AuthProvider เป็นผู้ตั้ง */
let unauthorizedHandler: (() => void) | null = null
export function setUnauthorizedHandler(fn: (() => void) | null) {
  unauthorizedHandler = fn
}

/** 401 จาก endpoint ทั่วไป = session ใช้ไม่ได้แล้ว (ยกเว้น /auth/* เช่น login ผิดรหัสที่ 401 เป็นเรื่องปกติ) */
function notifyIfUnauthorized(status: number, path: string) {
  if (status === 401 && !path.startsWith('/auth/')) unauthorizedHandler?.()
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
  const data = parseBody(text, res.status, res.ok)
  if (!res.ok) {
    notifyIfUnauthorized(res.status, path)
    throw new HttpError(res.status, data as ApiError | null)
  }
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
    notifyIfUnauthorized(res.status, path)
    const text = await res.text()
    throw new HttpError(res.status, parseBody(text, res.status, false) as ApiError)
  }
  return res.blob()
}
