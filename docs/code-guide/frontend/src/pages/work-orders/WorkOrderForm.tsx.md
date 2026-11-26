# `frontend/src/pages/work-orders/WorkOrderForm.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/work-orders/`](README.md) · ไฟล์จริง: [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](../../../../../../frontend/src/pages/work-orders/WorkOrderForm.tsx) · 171 บรรทัด

## ไฟล์นี้ทำอะไร

ฟอร์มเปิด Work Order: อุปกรณ์ หัวข้อ รายละเอียด ความเร่งด่วน กำหนดเสร็จ มอบหมาย (Admin)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md) — `getEquipment`, `listEquipment`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/work-orders.api.ts`](../../api/work-orders.api.ts.md) — `createWorkOrder`, `listAssignees`
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/constants/categories.ts`](../../constants/categories.ts.md) — `CATEGORIES`
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `WO_PRIORITIES`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `DeviceCategory`
- [`frontend/src/types/work-order.ts`](../../types/work-order.ts.md) — `WorkOrderPriority`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `devLabel`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/work-orders/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderForm`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 24](../../../../../../frontend/src/pages/work-orders/WorkOrderForm.tsx#L24)

```tsx
export default function WorkOrderForm({ equipmentId, requestId, onDone, onClose }: WorkOrderFormProps)
```

เปิด Work Order (แจ้งซ่อม): อุปกรณ์ / หัวข้อ / รายละเอียด / ความเร่งด่วน / กำหนดเสร็จ / มอบหมาย (Admin)

#### `WorkOrderForm › set`

ฟังก์ชันย่อย · [บรรทัด 38](../../../../../../frontend/src/pages/work-orders/WorkOrderForm.tsx#L38)

```tsx
const set = (p: Partial<typeof f>) => setF((x) => ({ ...x, ...p }))
```

#### `WorkOrderForm › submit`

ฟังก์ชันย่อย · [บรรทัด 56](../../../../../../frontend/src/pages/work-orders/WorkOrderForm.tsx#L56)

```tsx
async function submit(e?: React.FormEvent)
```

#### `WorkOrderForm › req`

ฟังก์ชันย่อย · [บรรทัด 81](../../../../../../frontend/src/pages/work-orders/WorkOrderForm.tsx#L81)

```tsx
const req = (t: string) => (
```
