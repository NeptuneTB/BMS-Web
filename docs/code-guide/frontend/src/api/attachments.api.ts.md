# `frontend/src/api/attachments.api.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/api/`](README.md) · ไฟล์จริง: [`frontend/src/api/attachments.api.ts`](../../../../../frontend/src/api/attachments.api.ts)

## ไฟล์นี้ทำอะไร

ฟังก์ชันเรื่องไฟล์แนบ (รูป/เอกสาร) ของ Request — รูปแบบเดียวกับ auth.api.ts

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`frontend/src/config/env.ts`](../config/env.ts.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/types/attachment.ts`](../types/attachment.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/ReportSection.tsx`](../components/detail/sections/ReportSection.tsx.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import type { Attachment, AttachmentKind } from '../types/attachment'
```

ดึงชนิดข้อมูลไฟล์แนบ และชนิดไฟล์ (image = รูป / file = เอกสาร)

**บรรทัด 2**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 4–5**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 7–12**

```ts
/** รายการไฟล์แนบ */
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  if (env.useMock) return (await mock()).listAttachments(recordId, kind)
  // TODO: GET /records/:id/attachments?kind=
  return []
}
```

listAttachments — รายการไฟล์แนบของ Request (เลือกเฉพาะรูปหรือเฉพาะเอกสารได้): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 14–18**

```ts
/** + Image / + File */
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
  if (env.useMock) return (await mock()).uploadAttachment(recordId, kind, file)
  // TODO: POST /records/:id/attachments (multipart)
}
```

uploadAttachment — อัปโหลดไฟล์ (ปุ่ม + Image / + File): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต (multipart = รูปแบบส่งไฟล์)

**บรรทัด 20–25**

```ts
/** View / Open / Download — คืนไฟล์เป็น Blob */
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAttachment(recordId, attachmentId)
  // TODO: GET /records/:id/attachments/:attachmentId
  return null
}
```

downloadAttachment — ดาวน์โหลด/เปิดไฟล์ 1 ไฟล์: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 27–32**

```ts
/** Download all images / files เป็น .zip */
export async function downloadAllZip(recordId: string, kind: AttachmentKind): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAllZip(recordId, kind)
  // TODO: GET /records/:id/attachments.zip?kind=
  return null
}
```

downloadAllZip — ดาวน์โหลดรูปทั้งหมดหรือเอกสารทั้งหมดรวมเป็นไฟล์ .zip: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 34–38**

```ts
/** ลบไฟล์แนบ */
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteAttachment(recordId, attachmentId)
  // TODO: DELETE /records/:id/attachments/:attachmentId
}
```

deleteAttachment — ลบไฟล์แนบ: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
