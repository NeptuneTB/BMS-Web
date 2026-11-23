# `frontend/src/api/equipment.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/equipment.api.ts`](../../../../../../frontend/src/api/equipment.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องอุปกรณ์ — ตรงกับโมดูล equipment ของ backend รูปแบบเดียวกับ auth.api.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (18 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 19**

```ts
/** อุปกรณ์ (backend: โมดูล equipment — เดิม devices) */
```

คอมเมนต์บอกว่าคู่กับโมดูลไหนของ backend

**บรรทัด 20**

```ts
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
```

ดึงชนิดข้อมูล: อุปกรณ์ (Device), หมวด, ชนิดแบบฟอร์ม, หัวข้อในแบบฟอร์ม

**บรรทัด 21**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 23–24**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 26–31**

```ts
/** หมวดอุปกรณ์ */
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  if (env.useMock) return (await mock()).listCategories()
  // TODO: GET /equipment/categories
  return []
}
```

listCategories — รายชื่อหมวด (key เช่น ups และชื่อแสดงผล เช่น UPS): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 33–38**

```ts
/** รายการอุปกรณ์ (ทั้งหมด หรือเฉพาะหมวด) */
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  if (env.useMock) return (await mock()).listEquipment(cat)
  // TODO: GET /equipment?cat=
  return []
}
```

listEquipment — รายการอุปกรณ์ทั้งหมด หรือเฉพาะหมวดที่ระบุ: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 40–45**

```ts
/** อุปกรณ์ 1 ตัว */
export async function getEquipment(id: string): Promise<Device | null> {
  if (env.useMock) return (await mock()).getEquipment(id)
  // TODO: GET /equipment/:id
  return null
}
```

getEquipment — ข้อมูลอุปกรณ์ 1 ตัวตามรหัส: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 47**

```ts
/** แก้ไข Model / S/N / Location */
```

คอมเมนต์

**บรรทัด 48**

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
```

updateEquipment — แก้อุปกรณ์ได้แค่ 3 ช่อง: Model, S/N (เลขเครื่อง), ตำแหน่ง

**บรรทัด 49–51**

```ts
  if (env.useMock) return (await mock()).updateEquipment(id, data)
  // TODO: PATCH /equipment/:id
}
```

ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / ปิดฟังก์ชัน

**บรรทัด 53–58**

```ts
/** ตัวเลือก Service */
export async function getServiceOptions(equipmentId: string): Promise<string[]> {
  if (env.useMock) return (await mock()).getServiceOptions(equipmentId)
  // TODO: GET /equipment/:id/service-options
  return []
}
```

getServiceOptions — ตัวเลือกบริการของอุปกรณ์นั้น (เช่น PM, ซ่อม) ใช้ในช่อง Service: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 60–65**

```ts
/** โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv) */
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  if (env.useMock) return (await mock()).getInspectionForm(formType)
  // TODO: GET /inspection-forms/:formType
  return []
}
```

getInspectionForm — หัวข้อแบบฟอร์มตรวจไฟฟ้าตามชนิด (หม้อแปลง / แรงต่ำ / แรงสูง): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 67–71**

```ts
/** เพิ่มอุปกรณ์ */
export function createEquipment(data: unknown) {
  // TODO: POST /equipment
  void data
}
```

createEquipment — เพิ่มอุปกรณ์ใหม่: ยังไม่ได้ทำ (บรรทัด 52 แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน) ยังไม่มีหน้าไหนเรียกใช้

**บรรทัด 73–77**

```ts
/** category / type / model */
export function listCatalog(kind: string) {
  // TODO: GET /equipment-catalog?kind=
  void kind
}
```

listCatalog — ข้อมูลอ้างอิง (หมวด / ชนิด / รุ่น): ยังไม่ได้ทำ
