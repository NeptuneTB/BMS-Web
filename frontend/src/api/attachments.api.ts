import type { Attachment, AttachmentKind } from '../types/attachment'
import { env } from '../config/env'
import { mock } from './mock'
import { apiUrl, del, download, get, upload } from './client'
import { downscaleImage } from '../utils/file'

/** URL เปิดไฟล์ (cookie ล็อกอินแนบไปเอง — ใช้กับ <img src> / ลิงก์เปิดไฟล์ได้) */
export const attachmentUrl = (recordId: string, attachmentId: string) => apiUrl(`/records/${recordId}/attachments/${attachmentId}`)
const withUrl = (recordId: string, a: Attachment): Attachment => ({ ...a, url: attachmentUrl(recordId, a.id) })

/** รายการไฟล์แนบ */
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  if (env.useMock) return (await mock()).listAttachments(recordId, kind)
  return (await get<Attachment[]>(`/records/${recordId}/attachments`, { kind })).map((a) => withUrl(recordId, a))
}

/** อัปโหลดไปที่ path — รูปย่อก่อนส่ง (ประหยัดพื้นที่ NAS / เน็ต) ย่อไม่ได้ใช้ไฟล์เดิม */
export async function uploadTo(base: string, kind: AttachmentKind, file: File): Promise<void> {
  let blob: Blob = file
  let name = file.name
  if (kind === 'image') {
    try {
      blob = await downscaleImage(file)
      name = name.replace(/\.[^.]+$/, '') + '.jpg'
    } catch {
      /* ใช้ไฟล์เดิม */
    }
  }
  await upload(`${base}/attachments/${kind}`, blob, name)
}

/** + Image / + File */
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
  if (env.useMock) return (await mock()).uploadAttachment(recordId, kind, file)
  await uploadTo(`/records/${recordId}`, kind, file)
}

/** View / Open / Download — คืนไฟล์เป็น Blob */
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAttachment(recordId, attachmentId)
  return download(`/records/${recordId}/attachments/${attachmentId}`)
}

/** Download all images / files เป็น .zip */
export async function downloadAllZip(recordId: string, kind: AttachmentKind): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAllZip(recordId, kind)
  // หน้าเว็บรวม .zip เองจาก downloadAttachment (ReportSection) — backend ไม่มี endpoint zip
  void recordId
  void kind
  return null
}

/** ลบไฟล์แนบ */
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteAttachment(recordId, attachmentId)
  await del(`/records/${recordId}/attachments/${attachmentId}`)
}
