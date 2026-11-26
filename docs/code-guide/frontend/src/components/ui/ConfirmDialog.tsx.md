# `frontend/src/components/ui/ConfirmDialog.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/ui/`](README.md) · ไฟล์จริง: [`frontend/src/components/ui/ConfirmDialog.tsx`](../../../../../../frontend/src/components/ui/ConfirmDialog.tsx) · 34 บรรทัด

## ไฟล์นี้ทำอะไร

กล่องยืนยันก่อนทำรายการสำคัญ (เช่น ลบ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Button.tsx`](Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Modal.tsx`](Modal.tsx.md) — `Modal`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../detail/MoreMenu.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ConfirmDialog`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/components/ui/ConfirmDialog.tsx#L15)

```tsx
export default function ConfirmDialog({ open, message, title = 'Confirm', okLabel = 'OK', danger, onConfirm, onCancel }: ConfirmDialogProps)
```

ยืนยันก่อนทำรายการ (เช่น Delete)
