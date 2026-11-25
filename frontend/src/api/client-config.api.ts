import { env } from '../config/env'
import { get } from './client'

/** ค่าตั้งจาก .env ของ backend ที่หน้าเว็บใช้ตรวจข้อมูลก่อนส่ง (backend ตรวจซ้ำเสมอ) */
export interface ClientConfig {
  passwordMinLength: number
  maxUploadMb: number
  /** นามสกุลรูป (ปุ่ม + Image) ไม่มีจุด เช่น 'jpg' */
  imageExtensions: string[]
  /** นามสกุลไฟล์ (ปุ่ม + File) — ตั้งที่ UPLOAD_FILE_EXTENSIONS */
  fileExtensions: string[]
}

/** ค่าเริ่มต้น = ค่าเริ่มต้นใน backend/.env.example (ใช้กับข้อมูลจำลอง และระหว่างรอโหลด) */
export const DEFAULT_CLIENT_CONFIG: ClientConfig = {
  passwordMinLength: 6,
  maxUploadMb: 20,
  imageExtensions: ['jpg', 'jpeg', 'png', 'webp'],
  fileExtensions: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'zip'],
}

export async function getClientConfig(): Promise<ClientConfig> {
  if (env.useMock) return DEFAULT_CLIENT_CONFIG
  return get<ClientConfig>('/client-config')
}
