# `frontend/src/components/detail/DetailPanel.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DetailPanel.tsx`](../../../../../../frontend/src/components/detail/DetailPanel.tsx) · 157 บรรทัด

## ไฟล์นี้ทำอะไร

แผงรายละเอียดของ Request: โหลดอุปกรณ์และรายการ แล้วแสดงส่วน Request → Inspection → Service Person → Customer → Report และบันทึกเมื่อแก้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/equipment.api.ts`](../../api/equipment.api.ts.md) — `getEquipment`, `getInspectionForm`, `updateEquipment`
- [`frontend/src/api/query-keys.ts`](../../api/query-keys.ts.md) — `queryKeys`
- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `createRecord`, `getNearestRecord`, `getRecord`, `updateRecordSection`
- [`frontend/src/hooks/useAuth.ts`](../../hooks/useAuth.ts.md) — `useAuth`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `RecordSection`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `todayStr`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `catLabel`, `devLabel`, `fullName`
- [`frontend/src/components/calendar/CalendarModal.tsx`](../calendar/CalendarModal.tsx.md) — `CalendarModal`
- [`frontend/src/components/common/EmptyState.tsx`](../common/EmptyState.tsx.md) — `EmptyState`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/detail/DetailHeader.tsx`](DetailHeader.tsx.md) — `DetailHeader`
- [`frontend/src/components/detail/SlidePanel.tsx`](SlidePanel.tsx.md) — `SlidePanel`
- [`frontend/src/components/detail/sections/InspectionSection.tsx`](sections/InspectionSection.tsx.md) — `InspectionSection`
- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md) — `PersonSection`
- [`frontend/src/components/detail/sections/ReportSection.tsx`](sections/ReportSection.tsx.md) — `ReportSection`
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md) — `RequestSection`, `RequestPatch`

**ใช้ไลบรารีภายนอก:** `react`, `@tanstack/react-query`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/pages/category/CategoryPage.tsx`](../../pages/category/CategoryPage.tsx.md)
- [`frontend/src/pages/my-request/index.tsx`](../../pages/my-request/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DetailPanel`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 30](../../../../../../frontend/src/components/detail/DetailPanel.tsx#L30)

```tsx
export default function DetailPanel({ deviceId, recordId, onSelectRecord, onClose }: DetailPanelProps)
```

หน้ารายละเอียดอุปกรณ์: Request -> (Inspection) -> Service Person -> Customer -> Report

#### `DetailPanel › reload`

ฟังก์ชันย่อย · [บรรทัด 55](../../../../../../frontend/src/components/detail/DetailPanel.tsx#L55)

```tsx
const reload = () => {
```

โหลดข้อมูลแผงใหม่ (หลังแก้ไข/อัปโหลด)

#### `DetailPanel › saveSection`

ฟังก์ชันย่อย · [บรรทัด 63](../../../../../../frontend/src/components/detail/DetailPanel.tsx#L63)

```tsx
async function saveSection(section: RecordSection, data: unknown)
```

บันทึกส่วนที่แก้ไข

#### `DetailPanel › createToday`

ฟังก์ชันย่อย · [บรรทัด 82](../../../../../../frontend/src/components/detail/DetailPanel.tsx#L82)

```tsx
async function createToday()
```

สร้างรายการวันนี้ (อุปกรณ์ที่ยังไม่มีรายการ)
