# `frontend/src/api/attachments.api.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/attachments.api.ts`](../../../../../frontend/src/api/attachments.api.ts) · 54 บรรทัด

## ไฟล์นี้ทำอะไร

เรียก API ไฟล์แนบของ Request: รายการ อัปโหลด (ย่อรูปก่อนส่ง) ดาวน์โหลด ลบ และสร้าง URL เปิดไฟล์

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`frontend/src/types/attachment.ts`](../types/attachment.ts.md) — `Attachment`, `AttachmentKind`
- [`frontend/src/config/env.ts`](../config/env.ts.md) — `env`
- [`frontend/src/api/mock.ts`](mock.ts.md) — `mock`
- [`frontend/src/api/client.ts`](client.ts.md) — `apiUrl`, `del`, `download`, `get`, `upload`
- [`frontend/src/utils/file.ts`](../utils/file.ts.md) — `downscaleImage`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/inspections.api.ts`](inspections.api.ts.md)
- [`frontend/src/api/work-orders.api.ts`](work-orders.api.ts.md)
- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `attachmentUrl`

ฟังก์ชัน · export · [บรรทัด 8](../../../../../frontend/src/api/attachments.api.ts#L8)

```ts
export const attachmentUrl = (recordId: string, attachmentId: string) => apiUrl(`/records/${recordId}/attachments/${attachmentId}`)
```

URL เปิดไฟล์ (cookie ล็อกอินแนบไปเอง — ใช้กับ <img src> / ลิงก์เปิดไฟล์ได้)

### `withUrl`

ฟังก์ชัน · [บรรทัด 9](../../../../../frontend/src/api/attachments.api.ts#L9)

```ts
const withUrl = (recordId: string, a: Attachment): Attachment => ({ ...a, url: attachmentUrl(recordId, a.id) })
```

### `listAttachments`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../frontend/src/api/attachments.api.ts#L12)

```ts
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]>
```

รายการไฟล์แนบ

### `uploadTo`

ฟังก์ชัน · export · [บรรทัด 18](../../../../../frontend/src/api/attachments.api.ts#L18)

```ts
export async function uploadTo(base: string, kind: AttachmentKind, file: File): Promise<void>
```

อัปโหลดไปที่ path — รูปย่อก่อนส่ง (ประหยัดพื้นที่ NAS / เน็ต) ย่อไม่ได้ใช้ไฟล์เดิม

### `uploadAttachment`

ฟังก์ชัน · export · [บรรทัด 30](../../../../../frontend/src/api/attachments.api.ts#L30)

```ts
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void>
```

+ Image / + File

### `downloadAttachment`

ฟังก์ชัน · export · [บรรทัด 36](../../../../../frontend/src/api/attachments.api.ts#L36)

```ts
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null>
```

View / Open / Download — คืนไฟล์เป็น Blob

### `downloadAllZip`

ฟังก์ชัน · export · [บรรทัด 42](../../../../../frontend/src/api/attachments.api.ts#L42)

```ts
export async function downloadAllZip(recordId: string, kind: AttachmentKind): Promise<Blob | null>
```

Download all images / files เป็น .zip

### `deleteAttachment`

ฟังก์ชัน · export · [บรรทัด 50](../../../../../frontend/src/api/attachments.api.ts#L50)

```ts
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void>
```

ลบไฟล์แนบ
