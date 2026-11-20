import type { Attachment } from './attachment'

export type RecordStatus = 'Pending' | 'In Progress' | 'Completed' | 'Cancelled'

/** ผู้ลงนาม */
export interface SignatureBlock {
  company: string
  name: string
  signature: string
  date: string
}

/** รายการ Request / งานตรวจสอบ */
export interface MaintenanceRecord {
  id: string
  deviceId: string
  date: string
  status: RecordStatus
  service: string
  description: string
  location: string
  servicePerson: SignatureBlock
  customer: SignatureBlock
  inspection: Record<string, unknown>
  images: Attachment[]
  files: Attachment[]
  createdBy: string
  createdAt: number
}
