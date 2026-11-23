import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** หมวดอุปกรณ์ */
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  if (env.useMock) return (await mock()).listCategories()
  // TODO: GET /equipment/categories
  return []
}

/** รายการอุปกรณ์ (ทั้งหมด หรือเฉพาะหมวด) */
export async function listDevices(cat?: DeviceCategory): Promise<Device[]> {
  if (env.useMock) return (await mock()).listDevices(cat)
  // TODO: GET /equipment?cat=
  return []
}

/** อุปกรณ์ 1 ตัว */
export async function getDevice(id: string): Promise<Device | null> {
  if (env.useMock) return (await mock()).getDevice(id)
  // TODO: GET /equipment/:id
  return null
}

/** แก้ไข Model / S/N / Location */
export async function updateDevice(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  if (env.useMock) return (await mock()).updateDevice(id, data)
  // TODO: PATCH /equipment/:id
}

/** ตัวเลือก Service */
export async function getServiceOptions(deviceId: string): Promise<string[]> {
  if (env.useMock) return (await mock()).getServiceOptions(deviceId)
  // TODO: GET /equipment/:id/service-options
  return []
}

/** โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv) */
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  if (env.useMock) return (await mock()).getInspectionForm(formType)
  // TODO: GET /inspection-forms/:formType
  return []
}
