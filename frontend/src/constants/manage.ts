import type { Role } from '../types/account'

/** ชื่อหน้า / ชื่อบทบาท ของแต่ละประเภทบัญชีในหน้าจัดการบัญชี */
export const MANAGE: Record<Role, { title: string; singular: string }> = {
  tech: { title: 'จัดการบัญชีช่าง', singular: 'Technician' },
  user: { title: 'จัดการบัญชีผู้ใช้ทั่วไป', singular: 'User' },
  admin: { title: 'จัดการบัญชี Admin', singular: 'Admin' },
}
