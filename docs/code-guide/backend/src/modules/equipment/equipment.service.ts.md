# `backend/src/modules/equipment/equipment.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.service.ts`](../../../../../../backend/src/modules/equipment/equipment.service.ts) · 73 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของอุปกรณ์: รายการตายตัว 17 ตัว, แก้ได้แค่ Model / S/N / ตำแหน่ง และบันทึก audit log

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/enums/device-category.enum.ts`](../../common/enums/device-category.enum.ts.md) — `DeviceCategory`, `FormType`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `CATEGORIES`, `FORMS`, `serviceOptions`
- [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](dto/update-equipment.dto.ts.md) — `UpdateEquipmentDto`
- [`backend/src/modules/equipment/equipment.repository.ts`](equipment.repository.ts.md) — `EquipmentRepository`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.controller.ts`](equipment.controller.ts.md)
- [`backend/src/modules/equipment/equipment.module.ts`](equipment.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `EquipmentService`

Service / Provider · export · [บรรทัด 17](../../../../../../backend/src/modules/equipment/equipment.service.ts#L17)

```ts
export class EquipmentService
```

อุปกรณ์ — รายการล็อกตายตัว แก้ได้แค่ Model / S/N / ตำแหน่ง

#### `EquipmentService.getCategories`

method · [บรรทัด 24](../../../../../../backend/src/modules/equipment/equipment.service.ts#L24)

```ts
getCategories()
```

#### `EquipmentService.getInspectionForm`

method · [บรรทัด 29](../../../../../../backend/src/modules/equipment/equipment.service.ts#L29)

```ts
getInspectionForm(formType: string)
```

โครงฟอร์มตรวจสอบไฟฟ้า (std ไม่มีฟอร์ม = [])

#### `EquipmentService.findAll`

method · [บรรทัด 35](../../../../../../backend/src/modules/equipment/equipment.service.ts#L35)

```ts
async findAll(cat?: string)
```

#### `EquipmentService.findOne`

method · [บรรทัด 41](../../../../../../backend/src/modules/equipment/equipment.service.ts#L41)

```ts
async findOne(id: string)
```

#### `EquipmentService.getServiceOptions`

method · [บรรทัด 47](../../../../../../backend/src/modules/equipment/equipment.service.ts#L47)

```ts
async getServiceOptions(id: string)
```

#### `EquipmentService.update`

method · [บรรทัด 52](../../../../../../backend/src/modules/equipment/equipment.service.ts#L52)

```ts
async update(id: string, dto: UpdateEquipmentDto, actor: AuthUser)
```
