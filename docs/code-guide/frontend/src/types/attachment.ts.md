# `frontend/src/types/attachment.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/types/`](README.md) · ไฟล์จริง: [`frontend/src/types/attachment.ts`](../../../../../frontend/src/types/attachment.ts)

## ไฟล์นี้ทำอะไร

นิยามไฟล์แนบ (รูป / เอกสาร)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../components/detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/DocList.tsx`](../components/detail/report/DocList.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../components/detail/report/ImageCard.tsx.md)
- [`frontend/src/components/detail/report/ImageGrid.tsx`](../components/detail/report/ImageGrid.tsx.md)
- [`frontend/src/components/detail/report/ImageViewer.tsx`](../components/detail/report/ImageViewer.tsx.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/record.ts`](record.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export type AttachmentKind = 'image' | 'file'
```

ชนิดไฟล์แนบ: image (รูป) หรือ file (เอกสาร)

**บรรทัด 3**

```ts
/** ไฟล์แนบ (รูป / เอกสาร) */
```

คอมเมนต์

**บรรทัด 4**

```ts
export interface Attachment {
```

เริ่มนิยามไฟล์แนบ 1 ไฟล์

**บรรทัด 5**

```ts
  id: string
```

รหัสไฟล์

**บรรทัด 6**

```ts
  name: string
```

ชื่อไฟล์

**บรรทัด 7**

```ts
  mime: string
```

ชนิดไฟล์แบบมาตรฐาน (mime เช่น image/jpeg, application/pdf)

**บรรทัด 8**

```ts
  size: number
```

ขนาดไฟล์ (ไบต์)

**บรรทัด 9–10**

```ts
  /** URL สำหรับแสดง/เปิดไฟล์ */
  url?: string
```

ที่อยู่สำหรับเปิดดูไฟล์ (ไม่บังคับ)

**บรรทัด 11**

```ts
}
```

ปิดนิยาม
