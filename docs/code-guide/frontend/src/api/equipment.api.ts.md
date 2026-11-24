# `frontend/src/api/equipment.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/equipment.api.ts`](../../../../../frontend/src/api/equipment.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องอุปกรณ์ — ตรงกับโมดูล equipment ของ backend รูปแบบเดียวกับ auth.api.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/device.ts`](../types/device.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** อุปกรณ์ (backend: โมดูล equipment — เดิม devices) */
```

คอมเมนต์บอกว่าคู่กับโมดูลไหนของ backend

**บรรทัด 2**

```ts
import type { Device, DeviceCategory, FormType, InspectionField } from '../types/device'
```

ดึงชนิดข้อมูล: อุปกรณ์ (Device), หมวด, ชนิดแบบฟอร์ม, หัวข้อในแบบฟอร์ม

**บรรทัด 3**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 5–6**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 8–13**

```ts
/** หมวดอุปกรณ์ */
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]> {
  if (env.useMock) return (await mock()).listCategories()
  // TODO: GET /equipment/categories
  return []
}
```

listCategories — รายชื่อหมวด (key เช่น ups และชื่อแสดงผล เช่น UPS): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 15–20**

```ts
/** รายการอุปกรณ์ (ทั้งหมด หรือเฉพาะหมวด) */
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]> {
  if (env.useMock) return (await mock()).listEquipment(cat)
  // TODO: GET /equipment?cat=
  return []
}
```

listEquipment — รายการอุปกรณ์ทั้งหมด หรือเฉพาะหมวดที่ระบุ: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 22–27**

```ts
/** อุปกรณ์ 1 ตัว */
export async function getEquipment(id: string): Promise<Device | null> {
  if (env.useMock) return (await mock()).getEquipment(id)
  // TODO: GET /equipment/:id
  return null
}
```

getEquipment — ข้อมูลอุปกรณ์ 1 ตัวตามรหัส: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 29**

```ts
/** แก้ไข Model / S/N / Location */
```

คอมเมนต์

**บรรทัด 30**

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void> {
```

updateEquipment — แก้อุปกรณ์ได้แค่ 3 ช่อง: Model, S/N (เลขเครื่อง), ตำแหน่ง

**บรรทัด 31–33**

```ts
  if (env.useMock) return (await mock()).updateEquipment(id, data)
  // TODO: PATCH /equipment/:id
}
```

ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / ปิดฟังก์ชัน

**บรรทัด 35–40**

```ts
/** ตัวเลือก Service */
export async function getServiceOptions(equipmentId: string): Promise<string[]> {
  if (env.useMock) return (await mock()).getServiceOptions(equipmentId)
  // TODO: GET /equipment/:id/service-options
  return []
}
```

getServiceOptions — ตัวเลือกบริการของอุปกรณ์นั้น (เช่น PM, ซ่อม) ใช้ในช่อง Service: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 42–47**

```ts
/** โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv) */
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]> {
  if (env.useMock) return (await mock()).getInspectionForm(formType)
  // TODO: GET /inspection-forms/:formType
  return []
}
```

getInspectionForm — หัวข้อแบบฟอร์มตรวจไฟฟ้าตามชนิด (หม้อแปลง / แรงต่ำ / แรงสูง): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 49–53**

```ts
/** เพิ่มอุปกรณ์ — ไม่ได้ใช้: รายการอุปกรณ์ล็อกไว้ตายตัว (ไม่มีหน้าเพิ่มอุปกรณ์บนเว็บ) */
export function createEquipment(data: unknown) {
  // TODO: POST /equipment
  void data
}
```

createEquipment — เพิ่มอุปกรณ์: ไม่ได้ใช้ เพราะรายการอุปกรณ์ล็อกไว้ตายตัว ไม่มีหน้าเพิ่มอุปกรณ์บนเว็บ (บรรทัด 52 แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน)

**บรรทัด 55–59**

```ts
/** category / type / model */
export function listCatalog(kind: string) {
  // TODO: GET /equipment-catalog?kind=
  void kind
}
```

listCatalog — ข้อมูลอ้างอิง (หมวด / ชนิด / รุ่น): ยังไม่ได้ทำ
