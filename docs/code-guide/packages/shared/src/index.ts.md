# `packages/shared/src/index.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `packages/shared/src/`](README.md) · ไฟล์จริง: [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts) · 6 บรรทัด

## ไฟล์นี้ทำอะไร

จุดรวมของ @bms/shared: ส่งต่อทุกอย่างจาก devices / labels / permissions / validation

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/devices.ts`](devices.ts.md) — `*`
- [`packages/shared/src/labels.ts`](labels.ts.md) — `*`
- [`packages/shared/src/permissions.ts`](permissions.ts.md) — `*`
- [`packages/shared/src/validation.ts`](validation.ts.md) — `*`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/prisma/seed.ts`](../../../backend/prisma/seed.ts.md)
- [`backend/src/common/auth/auth-user.ts`](../../../backend/src/common/auth/auth-user.ts.md)
- [`backend/src/common/decorators/permissions.decorator.ts`](../../../backend/src/common/decorators/permissions.decorator.ts.md)
- [`backend/src/common/guards/permissions.guard.ts`](../../../backend/src/common/guards/permissions.guard.ts.md)
- [`backend/src/modules/equipment/dto/update-equipment.dto.ts`](../../../backend/src/modules/equipment/dto/update-equipment.dto.ts.md)
- [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../../backend/src/modules/equipment/entities/equipment.entity.ts.md)
- [`backend/src/modules/equipment/entities/inspection-form.entity.ts`](../../../backend/src/modules/equipment/entities/inspection-form.entity.ts.md)
- [`backend/src/modules/equipment/equipment.service.ts`](../../../backend/src/modules/equipment/equipment.service.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/create-record.dto.ts`](../../../backend/src/modules/inspection-occurrences/dto/create-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts`](../../../backend/src/modules/inspection-occurrences/dto/schedule-change.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/update-record.dto.ts`](../../../backend/src/modules/inspection-occurrences/dto/update-record.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/tests/records.service.spec.ts`](../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts.md)
- [`backend/src/modules/notifications/notification-generator.service.ts`](../../../backend/src/modules/notifications/notification-generator.service.ts.md)
- [`backend/src/modules/reports/report.labels.ts`](../../../backend/src/modules/reports/report.labels.ts.md)
- [`backend/src/modules/roles-permissions/permissions.service.ts`](../../../backend/src/modules/roles-permissions/permissions.service.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.service.ts`](../../../backend/src/modules/roles-permissions/roles-permissions.service.ts.md)
- [`backend/src/modules/users/dto/create-user.dto.ts`](../../../backend/src/modules/users/dto/create-user.dto.ts.md)
- [`backend/src/modules/users/dto/update-user.dto.ts`](../../../backend/src/modules/users/dto/update-user.dto.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../../../backend/src/modules/users/users.controller.ts.md)
- [`backend/src/modules/users/users.service.spec.ts`](../../../backend/src/modules/users/users.service.spec.ts.md)
- [`backend/src/modules/users/users.service.ts`](../../../backend/src/modules/users/users.service.ts.md)
- [`backend/src/modules/work-orders/dto/work-order.dto.ts`](../../../backend/src/modules/work-orders/dto/work-order.dto.ts.md)
- [`frontend/src/api/status-codes.ts`](../../../frontend/src/api/status-codes.ts.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../../../frontend/src/components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/constants/categories.ts`](../../../frontend/src/constants/categories.ts.md)
- [`frontend/src/constants/manage.ts`](../../../frontend/src/constants/manage.ts.md)
- [`frontend/src/constants/status.ts`](../../../frontend/src/constants/status.ts.md)
- [`frontend/src/mocks/handlers.ts`](../../../frontend/src/mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../../../frontend/src/mocks/seed.ts.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../../frontend/src/pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../../../frontend/src/pages/reports/index.tsx.md)
- [`frontend/src/schemas/equipment.schema.ts`](../../../frontend/src/schemas/equipment.schema.ts.md)
- [`frontend/src/types/device.ts`](../../../frontend/src/types/device.ts.md)
- [`frontend/src/types/permission.ts`](../../../frontend/src/types/permission.ts.md)
- [`frontend/src/types/record.ts`](../../../frontend/src/types/record.ts.md)
- [`frontend/src/types/user.ts`](../../../frontend/src/types/user.ts.md)
- [`frontend/src/types/work-order.ts`](../../../frontend/src/types/work-order.ts.md)
- [`frontend/src/utils/date.ts`](../../../frontend/src/utils/date.ts.md)
- [`frontend/src/utils/labels.ts`](../../../frontend/src/utils/labels.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `*`

ส่งต่อ (re-export) · export · [บรรทัด 2](../../../../../packages/shared/src/index.ts#L2)

```ts
export * from './devices.ts';
```

@bms/shared — ข้อมูลและกฎที่ใช้ร่วมกันระหว่าง backend และ frontend (ไม่มี dependency, ไม่มีโค้ดที่ขึ้นกับ Node / เบราว์เซอร์)

### `*`

ส่งต่อ (re-export) · export · [บรรทัด 3](../../../../../packages/shared/src/index.ts#L3)

```ts
export * from './labels.ts';
```

### `*`

ส่งต่อ (re-export) · export · [บรรทัด 4](../../../../../packages/shared/src/index.ts#L4)

```ts
export * from './permissions.ts';
```

### `*`

ส่งต่อ (re-export) · export · [บรรทัด 5](../../../../../packages/shared/src/index.ts#L5)

```ts
export * from './validation.ts';
```
