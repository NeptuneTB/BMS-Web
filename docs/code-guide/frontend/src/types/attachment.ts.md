# `frontend/src/types/attachment.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/attachment.ts`](../../../../../frontend/src/types/attachment.ts) · 11 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลไฟล์แนบ (รูป / เอกสาร)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](../api/work-orders.api.ts.md)
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../components/detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../components/detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/DocList.tsx`](../components/detail/report/DocList.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../components/detail/report/ImageCard.tsx.md)
- [`frontend/src/components/detail/report/ImageGrid.tsx`](../components/detail/report/ImageGrid.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../components/detail/report/ImageViewer.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/record.ts`](record.ts.md)
- [`frontend/src/types/work-order.ts`](work-order.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AttachmentKind`

ชนิดข้อมูล (type) · export · [บรรทัด 1](../../../../../frontend/src/types/attachment.ts#L1)

```ts
export type AttachmentKind = 'image' | 'file'
```

### `Attachment`

ชนิดข้อมูล (type) · export · [บรรทัด 4](../../../../../frontend/src/types/attachment.ts#L4)

```ts
export interface Attachment {
```

ไฟล์แนบ (รูป / เอกสาร)
