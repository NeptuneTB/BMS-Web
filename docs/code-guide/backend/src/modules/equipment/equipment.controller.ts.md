# `backend/src/modules/equipment/equipment.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/equipment.controller.ts`](../../../../../../backend/src/modules/equipment/equipment.controller.ts) · 56 บรรทัด

## ไฟล์นี้ทำอะไร

API อุปกรณ์: หมวด, รายการ, รายละเอียด, แก้ไข, ตัวเลือก Service และโครงฟอร์มตรวจ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](dto/update-equipment.dto.ts.md) — `UpdateEquipmentDto`
- [`backend/src/modules/equipment/equipment.service.ts`](equipment.service.ts.md) — `EquipmentService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.module.ts`](equipment.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `EquipmentController`

Controller (รับคำขอ API) · export · [บรรทัด 10](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L10)

```ts
export class EquipmentController
```

อุปกรณ์และหมวด (ทุกบทบาทดูได้ — แก้ไขได้เฉพาะ Technician ขึ้นไป)

#### `EquipmentController.getCategories`

method · [บรรทัด 16](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L16)

**API:** `GET /api/v1/equipment/categories`

```ts
getCategories()
```

หมวดอุปกรณ์

#### `EquipmentController.getInspectionForm`

method · [บรรทัด 22](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L22)

**API:** `GET /api/v1/equipment/forms/:formType`

```ts
getInspectionForm(@Param('formType') formType: string)
```

โครงฟอร์มตรวจสอบไฟฟ้า

#### `EquipmentController.findAll`

method · [บรรทัด 28](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L28)

**API:** `GET /api/v1/equipment`

```ts
findAll(@Query('cat') cat?: string)
```

รายการอุปกรณ์ (?cat=ups)

#### `EquipmentController.findOne`

method · [บรรทัด 34](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L34)

**API:** `GET /api/v1/equipment/:id`

```ts
findOne(@Param('id') id: string)
```

อุปกรณ์ 1 ตัว

#### `EquipmentController.getServiceOptions`

method · [บรรทัด 40](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L40)

**API:** `GET /api/v1/equipment/:id/services`

```ts
getServiceOptions(@Param('id') id: string)
```

ตัวเลือก Service

#### `EquipmentController.update`

method · [บรรทัด 46](../../../../../../backend/src/modules/equipment/equipment.controller.ts#L46)

**API:** `PATCH /api/v1/equipment/:id` — ต้องมีสิทธิ์ `records.edit`

```ts
update( @Param('id') id: string, @Body() dto: UpdateEquipmentDto, @CurrentUser() user: AuthUser, )
```

แก้ไข Model / S/N / ตำแหน่ง
