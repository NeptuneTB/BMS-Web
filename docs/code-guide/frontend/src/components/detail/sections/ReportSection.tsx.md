# `frontend/src/components/detail/sections/ReportSection.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/sections/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/sections/ReportSection.tsx`](../../../../../../../frontend/src/components/detail/sections/ReportSection.tsx) · 27 บรรทัด

## ไฟล์นี้ทำอะไร

ส่วน Report ของ Request: ไฟล์แนบ (รูป + เอกสาร)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/api/attachments.api.ts`](../../../api/attachments.api.ts.md) — `deleteAttachment`, `downloadAttachment`, `uploadAttachment`
- [`frontend/src/types/record.ts`](../../../types/record.ts.md) — `MaintenanceRecord`
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../AttachmentsSection.tsx.md) — `AttachmentsSection`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/DetailPanel.tsx`](../DetailPanel.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ReportSection`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 12](../../../../../../../frontend/src/components/detail/sections/ReportSection.tsx#L12)

```tsx
export default function ReportSection({ record: r, canEdit, onChanged }: ReportSectionProps)
```

ส่วน Report ของ Request: รูป + เอกสาร, + Image / + File, Download all
