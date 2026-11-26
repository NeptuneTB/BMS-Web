# `frontend/src/components/detail/report/ImageGrid.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/ImageGrid.tsx`](../../../../../../../frontend/src/components/detail/report/ImageGrid.tsx) · 35 บรรทัด

## ไฟล์นี้ทำอะไร

ตารางรูปทั้งหมด + ปุ่ม Download all images

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md) — `Attachment`
- [`frontend/src/components/detail/report/ImageCard.tsx`](ImageCard.tsx.md) — `ImageCard`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../AttachmentsSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ImageGrid`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 13](../../../../../../../frontend/src/components/detail/report/ImageGrid.tsx#L13)

```tsx
export default function ImageGrid({ images, canDelete, onView, onDelete, onDownloadAll }: ImageGridProps)
```

การ์ด Images: ตารางรูป + Download all images
