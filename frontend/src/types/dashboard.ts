import type { DeviceCategory, Device } from './device'
import type { RecordStatus } from './record'

export interface DashboardItem {
  id: string
  date: string
  status: RecordStatus
  service: string
  /** จำนวนวันจากวันนี้ (ติดลบ = เลยกำหนด) */
  days: number
  device: Device
}

/** ตัวเลข Dashboard (สถานะ / ความเร่งด่วน เป็นรหัสจาก backend) */
export interface DashboardSummary {
  today: string
  requests: {
    byStatus: Record<string, number>
    open: number
    overdue: number
    dueThisWeek: number
    pendingConfirmation: number
    pendingScheduleChanges: number
    last30Days: { total: number; byStatus: Record<string, number>; completionRate: number | null }
  }
  workOrders: {
    byStatus: Record<string, number>
    open: number
    pendingCloseApproval: number
    overdue: number
    openByPriority: Record<string, number>
  }
  categories: { cat: DeviceCategory; devices: number; open: number; overdue: number }[]
  upcoming: DashboardItem[]
  overdueList: DashboardItem[]
}
