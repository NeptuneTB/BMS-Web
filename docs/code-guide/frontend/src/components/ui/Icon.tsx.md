# `frontend/src/components/ui/Icon.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Icon.tsx`](../../../../../../frontend/src/components/ui/Icon.tsx) · 70 บรรทัด

## ไฟล์นี้ทำอะไร

ไอคอน SVG ทั้งหมดของเว็บ เรียกตามชื่อ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/CalendarModal.tsx`](../calendar/CalendarModal.tsx.md)
- [`frontend/src/components/detail/DetailHeader.tsx`](../detail/DetailHeader.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/SlidePanel.tsx`](../detail/SlidePanel.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../detail/report/ImageCard.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/Topbar.tsx`](../layout/Topbar.tsx.md)
- [`frontend/src/components/ui/Avatar.tsx`](Avatar.tsx.md)
- [`frontend/src/components/ui/Button.tsx`](Button.tsx.md)
- [`frontend/src/components/ui/DeviceSelect.tsx`](DeviceSelect.tsx.md)
- [`frontend/src/components/ui/Modal.tsx`](Modal.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `IconName`

ชนิดข้อมูล (type) · export · [บรรทัด 53](../../../../../../frontend/src/components/ui/Icon.tsx#L53)

```tsx
export type IconName = keyof typeof ICONS
```

### `Icon`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 61](../../../../../../frontend/src/components/ui/Icon.tsx#L61)

```tsx
export default function Icon({ name, size = 18 }: IconProps)
```

ไอคอน SVG ตามชื่อ
