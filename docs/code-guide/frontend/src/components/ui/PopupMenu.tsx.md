# `frontend/src/components/ui/PopupMenu.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/PopupMenu.tsx`](../../../../../../frontend/src/components/ui/PopupMenu.tsx) · 55 บรรทัด

## ไฟล์นี้ทำอะไร

เมนูป๊อปอัพใต้ปุ่ม (More / Profile / กระดิ่ง) คลิกข้างนอกหรือ Esc เพื่อปิด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md) — `useEscape`

**ใช้ไลบรารีภายนอก:** `react`, `react-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/components/layout/NotificationBell.tsx`](../layout/NotificationBell.tsx.md)
- [`frontend/src/components/layout/ProfileMenu.tsx`](../layout/ProfileMenu.tsx.md)
- [`frontend/src/components/ui/DeviceSelect.tsx`](DeviceSelect.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/my-request/AddRequestForm.tsx`](../../pages/my-request/AddRequestForm.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PopupMenu`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 14](../../../../../../frontend/src/components/ui/PopupMenu.tsx#L14)

```tsx
export default function PopupMenu({ anchor, onClose, children, className = '', align = 'right' }: PopupMenuProps)
```

เมนูป๊อปอัพใต้ปุ่ม (More / Profile / Bell) — คลิกนอกเมนูหรือ Esc เพื่อปิด
