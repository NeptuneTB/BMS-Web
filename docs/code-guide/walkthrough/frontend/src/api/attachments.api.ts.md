# `frontend/src/api/attachments.api.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`frontend/src/api/attachments.api.ts`](../../../../../../frontend/src/api/attachments.api.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ฟังก์ชันเรื่องไฟล์แนบ (รูป/เอกสาร) ของ Request — รูปแบบเดียวกับ auth.api.ts

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (15 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 16**

```ts
import type { Attachment, AttachmentKind } from '../types/attachment'
```

ดึงชนิดข้อมูลไฟล์แนบ และชนิดไฟล์ (image = รูป / file = เอกสาร)

**บรรทัด 17**

```ts
import { env } from '../config/env'
```

ดึงค่าตั้ง

**บรรทัด 19–20**

```ts
/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')
```

ฟังก์ชันย่อโหลด backend ปลอม

**บรรทัด 22–27**

```ts
/** รายการไฟล์แนบ */
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  if (env.useMock) return (await mock()).listAttachments(recordId, kind)
  // TODO: GET /records/:id/attachments?kind=
  return []
}
```

listAttachments — รายการไฟล์แนบของ Request (เลือกเฉพาะรูปหรือเฉพาะเอกสารได้): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืนรายการว่าง

**บรรทัด 29–33**

```ts
/** + Image / + File */
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
  if (env.useMock) return (await mock()).uploadAttachment(recordId, kind, file)
  // TODO: POST /records/:id/attachments (multipart)
}
```

uploadAttachment — อัปโหลดไฟล์ (ปุ่ม + Image / + File): ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต (multipart = รูปแบบส่งไฟล์)

**บรรทัด 35–40**

```ts
/** View / Open / Download — คืนไฟล์เป็น Blob */
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAttachment(recordId, attachmentId)
  // TODO: GET /records/:id/attachments/:attachmentId
  return null
}
```

downloadAttachment — ดาวน์โหลด/เปิดไฟล์ 1 ไฟล์: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 42–47**

```ts
/** Download all images / files เป็น .zip */
export async function downloadAllZip(recordId: string, kind: AttachmentKind): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAllZip(recordId, kind)
  // TODO: GET /records/:id/attachments.zip?kind=
  return null
}
```

downloadAllZip — ดาวน์โหลดรูปทั้งหมดหรือเอกสารทั้งหมดรวมเป็นไฟล์ .zip: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต / คืน null

**บรรทัด 49–53**

```ts
/** ลบไฟล์แนบ */
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteAttachment(recordId, attachmentId)
  // TODO: DELETE /records/:id/attachments/:attachmentId
}
```

deleteAttachment — ลบไฟล์แนบ: ใช้ข้อมูลจำลอง / ที่อยู่ในอนาคต
