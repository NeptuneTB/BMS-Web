# `frontend/src/components/detail/report/DocCard.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/DocCard.tsx`](../../../../../../../frontend/src/components/detail/report/DocCard.tsx) · 42 บรรทัด

## ไฟล์นี้ทำอะไร

แถวเอกสาร 1 ไฟล์: Open / Download / ลบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md) — `Attachment`
- [`frontend/src/utils/file.ts`](../../../utils/file.ts.md) — `extOf`, `fmtSize`
- [`frontend/src/components/ui/Button.tsx`](../../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Icon.tsx`](../../ui/Icon.tsx.md) — `Icon`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/report/DocList.tsx`](DocList.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DocCard`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../../frontend/src/components/detail/report/DocCard.tsx#L15)

```tsx
export default function DocCard({ file: a, canDelete, onOpen, onDownload, onDelete }: DocCardProps)
```

แถวเอกสาร: Open / Download / ลบ
