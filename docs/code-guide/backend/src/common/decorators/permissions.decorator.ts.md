# `backend/src/common/decorators/permissions.decorator.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/permissions.decorator.ts`](../../../../../../backend/src/common/decorators/permissions.decorator.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

@RequirePermissions('...') — ป้ายบอกว่า endpoint นี้ต้องมีสิทธิ์อะไร (PermissionsGuard อ่านป้ายนี้) และใส่คำอธิบาย 403 ในเอกสาร API

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../packages/shared/src/index.ts.md) — `Permission`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/swagger`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/permissions.guard.ts`](../guards/permissions.guard.ts.md)
- [`backend/src/modules/attachments/attachments.controller.ts`](../../modules/attachments/attachments.controller.ts.md)
- [`backend/src/modules/dashboard/dashboard.controller.ts`](../../modules/dashboard/dashboard.controller.ts.md)
- [`backend/src/modules/equipment/equipment.controller.ts`](../../modules/equipment/equipment.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/my-requests.controller.ts`](../../modules/inspection-occurrences/my-requests.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/records.controller.ts`](../../modules/inspection-occurrences/records.controller.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.controller.ts`](../../modules/inspection-occurrences/schedule-changes.controller.ts.md)
- [`backend/src/modules/notifications/notifications.controller.ts`](../../modules/notifications/notifications.controller.ts.md)
- [`backend/src/modules/reports/reports.controller.ts`](../../modules/reports/reports.controller.ts.md)
- [`backend/src/modules/roles-permissions/roles-permissions.controller.ts`](../../modules/roles-permissions/roles-permissions.controller.ts.md)
- [`backend/src/modules/users/users.controller.ts`](../../modules/users/users.controller.ts.md)
- [`backend/src/modules/work-orders/work-orders.controller.ts`](../../modules/work-orders/work-orders.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PERMISSIONS_KEY`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../../backend/src/common/decorators/permissions.decorator.ts#L5)

```ts
export const PERMISSIONS_KEY = 'permissions';
```

### `RequirePermissions`

ฟังก์ชัน · export · [บรรทัด 10](../../../../../../backend/src/common/decorators/permissions.decorator.ts#L10)

```ts
export const RequirePermissions = (...permissions: Permission[]) =>
```

สิทธิ์ที่ต้องมี (มีอย่างน้อยหนึ่งข้อ) เช่น @RequirePermissions('records.edit') — ไม่ติด = ทุกคนที่ล็อกอินเข้าได้
แสดงในเอกสาร API (Swagger) เป็นคำตอบ 403 พร้อมรหัสสิทธิ์
