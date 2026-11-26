# `frontend/src/components/detail/ScheduleChangeDialog.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../../../../../../frontend/src/components/detail/ScheduleChangeDialog.tsx) · 76 บรรทัด

## ไฟล์นี้ทำอะไร

กล่องขอเลื่อนรอบ (วันใหม่ + เหตุผล) หรือขอข้ามรอบ (เหตุผล)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/inspections.api.ts`](../../api/inspections.api.ts.md) — `requestScheduleChange`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `MaintenanceRecord`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md) — `Modal`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](MoreMenu.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ScheduleChangeDialog`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 18](../../../../../../frontend/src/components/detail/ScheduleChangeDialog.tsx#L18)

```tsx
export default function ScheduleChangeDialog({ record: r, type, direct, onClose, onDone }: ScheduleChangeDialogProps)
```

ขอเลื่อนรอบ (วันที่ใหม่ + เหตุผล) / ขอข้ามรอบ (เหตุผล) — ช่างยื่นให้ Admin อนุมัติ, Admin ทำได้ทันที

#### `ScheduleChangeDialog › submit`

ฟังก์ชันย่อย · [บรรทัด 25](../../../../../../frontend/src/components/detail/ScheduleChangeDialog.tsx#L25)

```tsx
async function submit()
```
