import { z } from 'zod'

/*
 * กฎตรวจข้อมูลอุปกรณ์ส่วนที่ "แก้ได้" ด้วย Zod
 *
 * รายการอุปกรณ์ (รหัส / ชื่อ / หมวด) ล็อกไว้ตายตัว — ไม่มีฟอร์มเพิ่มหรือลบอุปกรณ์
 * ผู้ใช้แก้ได้แค่ Model, S/N และตำแหน่ง — ใช้ตรวจตอนกด Save ในส่วน Request ของแผงรายละเอียด
 * (components/detail/sections/RequestSection.tsx: Model / S/N เก็บที่อุปกรณ์, Location เก็บที่ Request)
 * ตรวจฝั่งหน้าเว็บเพื่อแจ้งผู้ใช้ทันทีเท่านั้น backend ต้องตรวจซ้ำเสมอ
 */

/** ข้อความไม่บังคับ: ตัดช่องว่างหัวท้าย ยอมให้เว้นว่าง และจำกัดความยาว */
const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, { error: `${label}ไม่เกิน ${max} ตัวอักษร` })

export const equipmentDetailSchema = z.object({
  /** รุ่น เช่น Eaton 93PM-100 — เว้นว่างได้ (หน้าเว็บแสดงเป็น ----) */
  model: optionalText('Model ', 100),
  /** เลขเครื่อง เช่น EA93-2201-0457 — เว้นว่างได้ ห้ามมีช่องว่างกลางคำ */
  sn: optionalText('S/N ', 60).regex(/^\S*$/, { error: 'S/N ต้องไม่มีช่องว่าง' }),
  /** ตำแหน่งติดตั้ง (ข้อความ) — บังคับ */
  location: z.string().trim().min(1, { error: 'กรุณาระบุตำแหน่ง' }).max(200, { error: 'ตำแหน่งไม่เกิน 200 ตัวอักษร' }),
})

/** ค่าหลังตรวจผ่าน (ตัดช่องว่างหัวท้ายแล้ว) */
export type EquipmentDetailValues = z.output<typeof equipmentDetailSchema>

