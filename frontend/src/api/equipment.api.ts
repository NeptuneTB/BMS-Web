/** อุปกรณ์ (backend: โมดูล equipment — เดิม devices) */
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
import { env } from '../config/env'
import { mock } from './mock'
import { get, HttpError, patch } from './client'

/** หมวดอุปกรณ์ */
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  if (env.useMock) return (await mock()).listCategories()
  return get('/equipment/categories')
}

/** รายการอุปกรณ์ (ทั้งหมด หรือเฉพาะหมวด) */
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  if (env.useMock) return (await mock()).listEquipment(cat)
  return get<Device[]>('/equipment', { cat })
}

/** อุปกรณ์ 1 ตัว */
export async function getEquipment(id: string): Promise<Device | null> {
  if (env.useMock) return (await mock()).getEquipment(id)
  try {
    return await get<Device>(`/equipment/${id}`)
  } catch (e) {
    if (e instanceof HttpError && e.status === 404) return null
    throw e
  }
}

/** แก้ไข Model / S/N / Location */
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  if (env.useMock) return (await mock()).updateEquipment(id, data)
  await patch(`/equipment/${id}`, data)
}

/** ตัวเลือก Service */
export async function getServiceOptions(equipmentId: string): Promise<string[]> {
  if (env.useMock) return (await mock()).getServiceOptions(equipmentId)
  return get<string[]>(`/equipment/${equipmentId}/services`)
}

/** โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv) */
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  if (env.useMock) return (await mock()).getInspectionForm(formType)
  return get<InspectionField[]>(`/equipment/forms/${formType}`)
}

/** เพิ่มอุปกรณ์ — ไม่ได้ใช้: รายการอุปกรณ์ล็อกไว้ตายตัว (ไม่มีหน้าเพิ่มอุปกรณ์บนเว็บ) */
export function createEquipment(data: unknown) {
  // TODO: POST /equipment
  void data
}

/** category / type / model */
export function listCatalog(kind: string) {
  // TODO: GET /equipment-catalog?kind=
  void kind
}
