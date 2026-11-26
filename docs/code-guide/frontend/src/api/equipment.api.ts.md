# `frontend/src/api/equipment.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/equipment.api.ts`](../../../../../frontend/src/api/equipment.api.ts) · 46 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API อุปกรณ์: หมวด รายการ รายละเอียด แก้ไข ตัวเลือก Service และโครงฟอร์มตรวจ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/device.ts`](../types/device.ts.md) — `Device`, `DeviceCategory`, `FormType`, `InspectionField`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `get`, `HttpError`, `patch`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../components/detail/DetailPanel.tsx.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `listCategories`

ฟังก์ชัน · export · [บรรทัด 7](../../../../../frontend/src/api/equipment.api.ts#L7)

```ts
export async function listCategories(): Promise<{ key: DeviceCategory; label: string }[]>
```

หมวดอุปกรณ์

### `listEquipment`

ฟังก์ชัน · export · [บรรทัด 13](../../../../../frontend/src/api/equipment.api.ts#L13)

```ts
export async function listEquipment(cat?: DeviceCategory): Promise<Device[]>
```

รายการอุปกรณ์ (ทั้งหมด หรือเฉพาะหมวด)

### `getEquipment`

ฟังก์ชัน · export · [บรรทัด 19](../../../../../frontend/src/api/equipment.api.ts#L19)

```ts
export async function getEquipment(id: string): Promise<Device | null>
```

อุปกรณ์ 1 ตัว

### `updateEquipment`

ฟังก์ชัน · export · [บรรทัด 30](../../../../../frontend/src/api/equipment.api.ts#L30)

```ts
export async function updateEquipment(id: string, data: Partial<Pick<Device, 'model' | 'sn' | 'location'>>): Promise<void>
```

แก้ไข Model / S/N / Location

### `getServiceOptions`

ฟังก์ชัน · export · [บรรทัด 36](../../../../../frontend/src/api/equipment.api.ts#L36)

```ts
export async function getServiceOptions(equipmentId: string): Promise<string[]>
```

ตัวเลือก Service

### `getInspectionForm`

ฟังก์ชัน · export · [บรรทัด 42](../../../../../frontend/src/api/equipment.api.ts#L42)

```ts
export async function getInspectionForm(formType: FormType): Promise<InspectionField[]>
```

โครงฟอร์มตรวจสอบไฟฟ้า (trafo / mdb / hv)
