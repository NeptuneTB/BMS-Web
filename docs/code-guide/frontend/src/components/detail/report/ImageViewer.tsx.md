# `frontend/src/components/detail/report/ImageViewer.tsx`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/report/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/report/ImageViewer.tsx`](../../../../../../../frontend/src/components/detail/report/ImageViewer.tsx) · 54 บรรทัด

## ไฟล์นี้ทำอะไร

ป๊อปอัพดูรูปขนาดใหญ่ เลื่อนซ้าย / ขวาได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../../../types/attachment.ts.md) — `Attachment`
- [`frontend/src/components/ui/Button.tsx`](../../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/Icon.tsx`](../../ui/Icon.tsx.md) — `Icon`
- [`frontend/src/components/ui/Modal.tsx`](../../ui/Modal.tsx.md) — `Modal`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../AttachmentsSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `ImageViewer`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 15](../../../../../../../frontend/src/components/detail/report/ImageViewer.tsx#L15)

```tsx
export default function ImageViewer({ images, index, onDownload, onClose }: ImageViewerProps)
```

ป๊อปอัพดูรูป (เลื่อนซ้าย/ขวาได้)

#### `ImageViewer › close`

ฟังก์ชันย่อย · [บรรทัด 21](../../../../../../../frontend/src/components/detail/report/ImageViewer.tsx#L21)

```tsx
const close = () => {
```
