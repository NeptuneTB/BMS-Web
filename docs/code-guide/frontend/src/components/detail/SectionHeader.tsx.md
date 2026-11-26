# `frontend/src/components/detail/SectionHeader.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/SectionHeader.tsx`](../../../../../../frontend/src/components/detail/SectionHeader.tsx) · 38 บรรทัด

## ไฟล์นี้ทำอะไร

หัวของแต่ละส่วน พร้อมปุ่ม Edit / Save / Cancel

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/sections/InspectionSection.tsx`](sections/InspectionSection.tsx.md)
- [`frontend/src/components/detail/sections/PersonSection.tsx`](sections/PersonSection.tsx.md)
- [`frontend/src/components/detail/sections/RequestSection.tsx`](sections/RequestSection.tsx.md)
- [`frontend/src/pages/manage/ManagePanel.tsx`](../../pages/manage/ManagePanel.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `SectionHeader`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../frontend/src/components/detail/SectionHeader.tsx#L15)

```tsx
export default function SectionHeader({ title, editable, editing, saving, onEdit, onSave, onCancel, extra }: SectionHeaderProps)
```

หัวส่วน + ปุ่ม Edit / Save / Cancel
