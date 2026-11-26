# `frontend/src/pages/dashboard/index.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/pages/dashboard/`](README.md) · ไฟล์จริง: [`frontend/src/pages/dashboard/index.tsx`](../../../../../../frontend/src/pages/dashboard/index.tsx) · 180 บรรทัด

## ไฟล์นี้ทำอะไร

หน้า Dashboard: ตัวเลขงานค้าง / ใกล้ถึง / เลยกำหนด / รอยืนยัน / Work Order / รายหมวด และตารางงาน — คลิกเพื่อไปหน้าที่เกี่ยวข้อง

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/dashboard.api.ts`](../../api/dashboard.api.ts.md) — `getDashboard`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/status-codes.ts`](../../api/status-codes.ts.md) — `WO_PRIORITY_TH`, `WO_STATUS_TH`, `statusToThai`, `RecordStatusCode`, `WorkOrderPriorityCode`, `WorkOrderStatusCode`
- [`frontend/src/components/ui/StatusBadge.tsx`](../../components/ui/StatusBadge.tsx.md) — `StatusBadge`
- [`frontend/src/config/routes.ts`](../../config/routes.ts.md) — `devicePath`, `ROUTES`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/types/dashboard.ts`](../../types/dashboard.ts.md) — `DashboardItem`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`

**ใช้ไลบรารีภายนอก:** `@tanstack/react-query`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/app/router/routes.tsx`](../../app/router/routes.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Stat`

Component (หน้าจอ / ชิ้นส่วน) · [บรรทัด 14](../../../../../../frontend/src/pages/dashboard/index.tsx#L14)

```tsx
function Stat({ value, label, tone, to }: { value: number | string; label: string; tone?: 'warn' | 'bad' | 'ok'; to?: string })
```

ตัวเลข 1 ช่อง (คลิกได้ถ้ามีปลายทาง)

### `ItemTable`

Component (หน้าจอ / ชิ้นส่วน) · [บรรทัด 32](../../../../../../frontend/src/pages/dashboard/index.tsx#L32)

```tsx
function ItemTable({ items, empty }: { items: DashboardItem[]; empty: string })
```

ตารางรายการ Request (ใกล้ถึง / เลยกำหนด)

### `Dashboard`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 59](../../../../../../frontend/src/pages/dashboard/index.tsx#L59)

```tsx
export default function Dashboard()
```

Dashboard: งานค้าง / ใกล้ถึง / เลยกำหนด / รอยืนยัน / Work Order / รายหมวด
