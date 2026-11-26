# `frontend/src/components/detail/DetailHeader.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/DetailHeader.tsx`](../../../../../../frontend/src/components/detail/DetailHeader.tsx) · 53 บรรทัด

## ไฟล์นี้ทำอะไร

หัวแผงรายละเอียด: วันที่, ปุ่มปฏิทินของอุปกรณ์, ปุ่ม Duplicate และ More

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/usePermission.ts`](../../hooks/usePermission.ts.md) — `usePermission`
- [`frontend/src/types/device.ts`](../../types/device.ts.md) — `Device`
- [`frontend/src/types/record.ts`](../../types/record.ts.md) — `MaintenanceRecord`
- [`frontend/src/utils/date.ts`](../../utils/date.ts.md) — `fmtDate`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Icon.tsx`](../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/detail/DuplicateDialog.tsx`](DuplicateDialog.tsx.md) — `DuplicateDialog`
- [`frontend/src/components/detail/MoreMenu.tsx`](MoreMenu.tsx.md) — `MoreMenu`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](DetailPanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DetailHeader`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 20](../../../../../../frontend/src/components/detail/DetailHeader.tsx#L20)

```tsx
export default function DetailHeader({ record, device, onOpenCalendar, onSelectRecord, onChanged }: DetailHeaderProps)
```

หัวแผง: วันที่ + ไอคอนปฏิทิน + ปุ่ม Duplicate / More
