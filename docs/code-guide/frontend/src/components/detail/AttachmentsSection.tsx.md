# `frontend/src/components/detail/AttachmentsSection.tsx`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `frontend/src/components/detail/`](README.md) · ไฟล์จริง: [`frontend/src/components/detail/AttachmentsSection.tsx`](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx) · 180 บรรทัด

## ไฟล์นี้ทำอะไร

ส่วนไฟล์แนบ: แสดงรูปและเอกสาร, ปุ่ม + Image / + File (ตรวจชนิด/ขนาดก่อนส่ง), Download all, ลบ — ใช้ทั้ง Request และ Work Order

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/hooks/useClientConfig.ts`](../../hooks/useClientConfig.ts.md) — `useClientConfig`
- [`frontend/src/hooks/useToast.ts`](../../hooks/useToast.ts.md) — `toast`
- [`frontend/src/types/attachment.ts`](../../types/attachment.ts.md) — `Attachment`, `AttachmentKind`
- [`frontend/src/utils/file.ts`](../../utils/file.ts.md) — `downloadBlob`, `extOf`
- [`frontend/src/utils/zip.ts`](../../utils/zip.ts.md) — `makeZip`
- [`frontend/src/components/ui/Button.tsx`](../ui/Button.tsx.md) — `Button`
- [`frontend/src/components/ui/ConfirmDialog.tsx`](../ui/ConfirmDialog.tsx.md) — `ConfirmDialog`
- [`frontend/src/components/ui/Modal.tsx`](../ui/Modal.tsx.md) — `Modal`
- [`frontend/src/components/detail/report/DocList.tsx`](report/DocList.tsx.md) — `DocList`
- [`frontend/src/components/detail/report/ImageGrid.tsx`](report/ImageGrid.tsx.md) — `ImageGrid`
- [`frontend/src/components/detail/report/ImageViewer.tsx`](report/ImageViewer.tsx.md) — `ImageViewer`
- [`frontend/src/components/detail/SectionHeader.tsx`](SectionHeader.tsx.md) — `SectionHeader`

**ใช้ไลบรารีภายนอก:** `react`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/ReportSection.tsx`](sections/ReportSection.tsx.md)
- [`frontend/src/pages/work-orders/WorkOrderDetail.tsx`](../../pages/work-orders/WorkOrderDetail.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AttachmentsSection`

Component (หน้าจอ / ชิ้นส่วน) · export default · [บรรทัด 28](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx#L28)

```tsx
export default function AttachmentsSection({ title, images, files: docs, canEdit, zipName, upload: uploadOne, download, remove: removeOne, onChanged }: AttachmentsSectionProps)
```

ส่วนไฟล์แนบ: รูป + เอกสาร, + Image / + File, Download all (ใช้กับ Request และ Work Order)

#### `AttachmentsSection › upload`

ฟังก์ชันย่อย · [บรรทัด 39](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx#L39)

```tsx
async function upload(kind: AttachmentKind, files: FileList | null)
```

+ Image / + File : อัปโหลดทีละไฟล์

#### `AttachmentsSection › downloadOne`

ฟังก์ชันย่อย · [บรรทัด 63](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx#L63)

```tsx
async function downloadOne(a: Attachment)
```

ดาวน์โหลดไฟล์เดียว

#### `AttachmentsSection › downloadAll`

ฟังก์ชันย่อย · [บรรทัด 70](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx#L70)

```tsx
async function downloadAll(list: Attachment[], label: string)
```

Download all images / files (รวมเป็น .zip ในเบราว์เซอร์)

#### `AttachmentsSection › remove`

ฟังก์ชันย่อย · [บรรทัด 85](../../../../../../frontend/src/components/detail/AttachmentsSection.tsx#L85)

```tsx
async function remove()
```

ลบไฟล์แนบ
