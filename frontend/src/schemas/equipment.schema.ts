import { EQUIPMENT_LIMITS as L, SN_RE } from '@bms/shared'
import { z } from 'zod'

/** ข้อความไม่บังคับ: ตัดช่องว่างหัวท้าย ยอมให้เว้นว่าง และจำกัดความยาว */
const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, { error: `${label}ไม่เกิน ${max} ตัวอักษร` })

export const equipmentDetailSchema = z.object({
  model: optionalText('Model ', L.model),
  sn: optionalText('S/N ', L.sn).regex(SN_RE, { error: 'S/N ต้องไม่มีช่องว่าง' }),
  location: z.string().trim().min(1, { error: 'กรุณาระบุตำแหน่ง' }).max(L.location, { error: `ตำแหน่งไม่เกิน ${L.location} ตัวอักษร` }),
})

/** ค่าหลังตรวจผ่าน (ตัดช่องว่างหัวท้ายแล้ว) */
export type EquipmentDetailValues = z.output<typeof equipmentDetailSchema>

