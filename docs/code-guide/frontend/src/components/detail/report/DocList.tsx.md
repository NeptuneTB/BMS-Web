# `frontend/src/components/detail/report/DocList.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/DocList.tsx`](../../../../../../../frontend/src/components/detail/report/DocList.tsx) · 38 บรรทัด

## ไฟล์นี้ทำอะไร

การ์ดรายการเอกสาร + ปุ่ม Download all files

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md) — `Attachment`
- [`frontend/src/components/detail/report/DocCard.tsx`](DocCard.tsx.md) — `DocCard`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../AttachmentsSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DocList`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 14](../../../../../../../frontend/src/components/detail/report/DocList.tsx#L14)

```tsx
export default function DocList({ files, canDelete, onOpen, onDownload, onDelete, onDownloadAll }: DocListProps)
```

การ์ด Documents: รายการเอกสาร + Download all files
