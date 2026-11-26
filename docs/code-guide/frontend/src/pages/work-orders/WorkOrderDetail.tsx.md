# `frontend/src/pages/work-orders/WorkOrderDetail.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/work-orders/`](README.md) · ไฟล์จริง: [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx) · 314 บรรทัด

## ไฟล์นี้ทำอะไร

แผงรายละเอียด Work Order: ข้อมูล แก้ไข มอบหมาย ปุ่มเปลี่ยนสถานะตามสิทธิ์ ผลการซ่อม ไฟล์แนบ และประวัติ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/work-orders.api.ts`](../../api/work-orders.api.ts.md) — `addWorkOrderComment`, `assignWorkOrder`, `deleteWorkOrderAttachment`, `downloadWorkOrderAttachment`, `getWorkOrder`, `listAssignees`, `updateWorkOrder`, `uploadWorkOrderAttachment`, `workOrderAction`, `WorkOrderAction`
- [`frontend/src/components/common/EmptyState.tsx`](../../components/common/EmptyState.tsx.md) — `EmptyState`
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../../components/detail/AttachmentsSection.tsx.md) — `AttachmentsSection`
- [`frontend/src/components/detail/KvRow.tsx`](../../components/detail/KvRow.tsx.md) — `KvRow`
- [`frontend/src/components/detail/SectionHeader.tsx`](../../components/detail/SectionHeader.tsx.md) — `SectionHeader`
- [`frontend/src/components/detail/SlidePanel.tsx`](../../components/detail/SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](../../components/ui/Modal.tsx.md) — `Modal`
- [`frontend/src/components/ui/StatusBadge.tsx`](../../components/ui/StatusBadge.tsx.md) — `StatusBadge`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `devicePath`
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `WO_OPEN_STATUSES`, `WO_PRIORITIES`, `WO_PRIORITY_CLASS`, `WO_STATUS_CLASS`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/work-order.ts`](../../types/work-order.ts.md) — `Detail`, `WorkOrderPriority`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/work-orders/index.tsx`](index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrderDetail`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 58](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L58)

```tsx
export default function WorkOrderDetail({ workOrderId, onClose }: WorkOrderDetailProps)
```

แผงรายละเอียด Work Order: ข้อมูล / มอบหมาย / เปลี่ยนสถานะ / ไฟล์แนบ / ประวัติ

#### `WorkOrderDetail › reload`

ฟังก์ชันย่อย · [บรรทัด 78](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L78)

```tsx
const reload = () => {
```

#### `WorkOrderDetail › run`

ฟังก์ชันย่อย · [บรรทัด 84](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L84)

```tsx
async function run(fn: () => Promise<void>, ok: string)
```

#### `WorkOrderDetail › startAction`

ฟังก์ชันย่อย · [บรรทัด 97](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L97)

```tsx
function startAction(a: WorkOrderAction)
```

ปุ่มเปลี่ยนสถานะ: ถ้าต้องกรอกข้อความเปิด modal ก่อน

#### `WorkOrderDetail › confirmAction`

ฟังก์ชันย่อย · [บรรทัด 104](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L104)

```tsx
async function confirmAction()
```

#### `WorkOrderDetail › saveEdit`

ฟังก์ชันย่อย · [บรรทัด 133](../../../../../../frontend/src/pages/work-orders/WorkOrderDetail.tsx#L133)

```tsx
async function saveEdit()
```
