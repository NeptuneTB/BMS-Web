# `frontend/src/components/ui/Modal.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/Modal.tsx`](../../../../../../frontend/src/components/ui/Modal.tsx) · 35 บรรทัด

## ไฟล์นี้ทำอะไร

กล่อง modal กลางจอ (คลิกพื้นหลังหรือ Esc เพื่อปิด)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/useEscape.ts`](../../hooks/useEscape.ts.md) — `useEscape`
- [`frontend/src/components/ui/Icon.tsx`](Icon.tsx.md) — `Icon`

**ใช้ไลบรารีภายนอก:** `react-dom`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/calendar/DayPopup.tsx`](../calendar/DayPopup.tsx.md)
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/DuplicateDialog.tsx`](../detail/DuplicateDialog.tsx.md)
- [`frontend/src/components/detail/ScheduleChangeDialog.tsx`](../detail/ScheduleChangeDialog.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/ui/ConfirmDialog.tsx`](ConfirmDialog.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/schedule-changes/index.tsx`](../../pages/schedule-changes/index.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Modal`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 16](../../../../../../frontend/src/components/ui/Modal.tsx#L16)

```tsx
export default function Modal({ title, open, onClose, children, footer, wide, className = '' }: ModalProps)
```

กล่อง modal กลางจอ (คลิกพื้นหลัง / Esc เพื่อปิด)
