# `frontend/src/types/device.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/device.ts`](../../../../../frontend/src/types/device.ts) · 12 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลอุปกรณ์และฟอร์มตรวจ (นำมาจาก @bms/shared) และค่าที่กรอกในฟอร์ม

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `Device`, `DeviceCategory`, `FormType`, `InspectionField`, `InspectionFieldKind`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/equipment.api.ts`](../api/equipment.api.ts.md)
- [`frontend/src/api/inspections.api.ts`](../api/inspections.api.ts.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../components/detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/sections/InspectionSection.tsx`](../components/detail/sections/InspectionSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)
- [`frontend/src/components/ui/DeviceSelect.tsx`](../components/ui/DeviceSelect.tsx.md)
- [`frontend/src/config/routes.ts`](../config/routes.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/mocks/seed.ts`](../mocks/seed.ts.md)
- [`frontend/src/pages/category/CategoryPage.tsx`](../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../pages/my-request/AddRequestForm.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../pages/work-orders/WorkOrderForm.tsx.md)
- [`frontend/src/types/dashboard.ts`](dashboard.ts.md)
- [`frontend/src/types/notification.ts`](notification.ts.md)
- [`frontend/src/types/record.ts`](record.ts.md)
- [`frontend/src/types/work-order.ts`](work-order.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Device, DeviceCategory, FormType, InspectionField, InspectionFieldKind`

ส่งต่อ (re-export) · export · [บรรทัด 2](../../../../../frontend/src/types/device.ts#L2)

```ts
export type { Device, DeviceCategory, FormType, InspectionField, InspectionFieldKind } from '@bms/shared'
```

อุปกรณ์ / แบบฟอร์มตรวจ — ชนิดข้อมูลกลางอยู่ที่ @bms/shared (ใช้ร่วมกับ backend)

### `InspectionValue`

ชนิดข้อมูล (type) · export · [บรรทัด 5](../../../../../frontend/src/types/device.ts#L5)

```ts
export interface InspectionValue {
```

ค่าที่กรอกในแต่ละหัวข้อของฟอร์มตรวจสอบ
