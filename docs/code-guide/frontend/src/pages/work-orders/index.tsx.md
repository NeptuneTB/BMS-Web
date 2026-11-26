# `frontend/src/pages/work-orders/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/work-orders/`](README.md) · ไฟล์จริง: [`frontend/src/pages/work-orders/index.tsx`](../../../../../../frontend/src/pages/work-orders/index.tsx) · 135 บรรทัด

## ไฟล์นี้ทำอะไร

หน้า Work Order: แท็บงานค้าง / งานของฉัน / รออนุมัติปิด / ปิด-ยกเลิก / ทั้งหมด, ค้นหา, ปุ่มเปิดงาน และแผงรายละเอียด (?id=)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/work-orders.api.ts`](../../api/work-orders.api.ts.md) — `listWorkOrders`, `WorkOrderFilter`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/components/ui/Button.tsx`](../../components/ui/Button.tsx.md) — `Button`
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `WO_OPEN_STATUSES`, `WO_PRIORITY_CLASS`, `WO_STATUS_CLASS`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/types/work-order.ts`](../../types/work-order.ts.md) — `WorkOrder`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`, `todayStr`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](WorkOrderDetail.tsx.md) — `WorkOrderDetail`
- [`frontend/src/pages/work-orders/WorkOrderForm.tsx`](WorkOrderForm.tsx.md) — `WorkOrderForm`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `WorkOrders`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 26](../../../../../../frontend/src/pages/work-orders/index.tsx#L26)

```tsx
export default function WorkOrders()
```

Work Order: รายการ (กรองตามสถานะ / งานของฉัน / ค้นหา) + เปิดงาน + แผงรายละเอียด (?id=)

#### `WorkOrders › open`

ฟังก์ชันย่อย · [บรรทัด 42](../../../../../../frontend/src/pages/work-orders/index.tsx#L42)

```tsx
const open = (id: string | null) => setParams(id ? { id } : {})
```

#### `WorkOrders › late`

ฟังก์ชันย่อย · [บรรทัด 44](../../../../../../frontend/src/pages/work-orders/index.tsx#L44)

```tsx
const late = (w: WorkOrder) => !!w.dueDate && w.dueDate < today && WO_OPEN_STATUSES.includes(w.status)
```
