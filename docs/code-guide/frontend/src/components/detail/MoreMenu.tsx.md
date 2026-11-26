# `frontend/src/components/detail/MoreMenu.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/MoreMenu.tsx`](../../../../../../frontend/src/components/detail/MoreMenu.tsx) · 136 บรรทัด

## ไฟล์นี้ทำอะไร

เมนู More ของ Request: Print, Export, ส่งงาน, ยืนยัน / ส่งกลับ, Mark as Completed, ขอเลื่อน / ข้ามรอบ, เปิด Work Order, Delete — แสดงตามสิทธิ์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `confirmRecord`, `deleteRecord`, `markCompleted`, `rejectRecord`, `submitForConfirmation`
- [`frontend/src/constants/status.ts`](../../constants/status.ts.md) — `OPEN_STATUSES`
- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `MaintenanceRecord`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/utils/file.ts`](../../utils/file.ts.md) — `downloadBlob`
- [`frontend/src/utils/labels.ts`](../../utils/labels.ts.md) — `devLabel`
- [`frontend/src/components/ui/ConfirmDialog.tsx`](../ui/ConfirmDialog.tsx.md) — `ConfirmDialog`
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/MenuItem.tsx`](../ui/MenuItem.tsx.md) — `MenuItem`
- [`frontend/src/components/ui/PopupMenu.tsx`](../ui/PopupMenu.tsx.md) — `PopupMenu`
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](ScheduleChangeDialog.tsx.md) — `ScheduleChangeDialog`

**ใช้ไลบรารีภายนอก:** `react`, `react-router-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailHeader.tsx`](DetailHeader.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `MoreMenu`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 26](../../../../../../frontend/src/components/detail/MoreMenu.tsx#L26)

```tsx
export default function MoreMenu({ record, device, onChanged, onDeleted }: MoreMenuProps)
```

ปุ่ม More: Print / Export / ส่งงาน / ยืนยันงาน / ส่งกลับแก้ไข / Mark as Completed / เลื่อน-ข้ามรอบ / เปิด Work Order / Delete

#### `MoreMenu › handlePrint`

ฟังก์ชันย่อย · [บรรทัด 34](../../../../../../frontend/src/components/detail/MoreMenu.tsx#L34)

```tsx
function handlePrint()
```

Print (พิมพ์เฉพาะแผงรายละเอียด)

#### `MoreMenu › handleExport`

ฟังก์ชันย่อย · [บรรทัด 41](../../../../../../frontend/src/components/detail/MoreMenu.tsx#L41)

```tsx
function handleExport()
```

Export (.json)

#### `MoreMenu › run`

ฟังก์ชันย่อย · [บรรทัด 46](../../../../../../frontend/src/components/detail/MoreMenu.tsx#L46)

```tsx
async function run(fn: () => Promise<void>, ok: string)
```

เรียก API แล้วแจ้งผล (error เป็น toast สีแดง)

#### `MoreMenu › handleDelete`

ฟังก์ชันย่อย · [บรรทัด 64](../../../../../../frontend/src/components/detail/MoreMenu.tsx#L64)

```tsx
async function handleDelete()
```

Delete (Admin)
