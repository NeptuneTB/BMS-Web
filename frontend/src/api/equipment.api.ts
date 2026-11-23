/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ฟังก์ชันเรื่องอุปกรณ์: รายการหมวด (UPS/Battery/...) รายการอุปกรณ์ ข้อมูลอุปกรณ์ 1 ตัว แก้
 *   Model/S/N/ตำแหน่ง และแบบฟอร์มตรวจไฟฟ้า — เชื่อมกับโมดูล equipment ของ backend
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - config/env.ts
 *   - mocks/handlers.ts
 *   - types/device.ts
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - components/detail/DetailPanel.tsx
 *   - pages/category/CategoryPage.tsx
 *   - pages/my-request/AddRequestForm.tsx
 * ── จบคู่มือไฟล์ ──
 */
/** อุปกรณ์ (backend: โมดูล equipment — เดิม devices) */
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
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  if (env.useMock) return (await mock()).listEquipment(cat)
  // TODO: GET /equipment?cat=
  return []
}

/** อุปกรณ์ 1 ตัว */
export async function getEquipment(id: string): Promise<Device | null> {
  if (env.useMock) return (await mock()).getEquipment(id)
  // TODO: GET /equipment/:id
  return null
}

/** แก้ไข Model / S/N / Location */
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
  if (env.useMock) return (await mock()).updateEquipment(id, data)
  // TODO: PATCH /equipment/:id
}

/** ตัวเลือก Service */
export async function getServiceOptions(equipmentId: string): Promise<string[]> {
  if (env.useMock) return (await mock()).getServiceOptions(equipmentId)
  // TODO: GET /equipment/:id/service-options
  return []
}

/** โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv) */
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  if (env.useMock) return (await mock()).getInspectionForm(formType)
  // TODO: GET /inspection-forms/:formType
  return []
}

/** เพิ่มอุปกรณ์ */
export function createEquipment(data: unknown) {
  // TODO: POST /equipment
  void data
}

/** category / type / model */
export function listCatalog(kind: string) {
  // TODO: GET /equipment-catalog?kind=
  void kind
}
