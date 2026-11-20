import type { Attachment, AttachmentKind } from '../types/attachment'
import { env } from '../config/env'

/** API จำลอง (โหลดเฉพาะตอน VITE_USE_MOCK=true) */
const mock = () => import('../mocks/handlers')

/** รายการไฟล์แนบ */
export async function listAttachments(recordId: string, kind?: AttachmentKind): Promise<Attachment[]> {
  if (env.useMock) return (await mock()).listAttachments(recordId, kind)
  // TODO: GET /records/:id/attachments?kind=
  return []
}

/** + Image / + File */
export async function uploadAttachment(recordId: string, kind: AttachmentKind, file: File): Promise<void> {
  if (env.useMock) return (await mock()).uploadAttachment(recordId, kind, file)
  // TODO: POST /records/:id/attachments (multipart)
}

/** View / Open / Download — คืนไฟล์เป็น Blob */
export async function downloadAttachment(recordId: string, attachmentId: string): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAttachment(recordId, attachmentId)
  // TODO: GET /records/:id/attachments/:attachmentId
  return null
}

/** Download all images / files เป็น .zip */
export async function downloadAllZip(recordId: string, kind: AttachmentKind): Promise<Blob | null> {
  if (env.useMock) return (await mock()).downloadAllZip(recordId, kind)
  // TODO: GET /records/:id/attachments.zip?kind=
  return null
}

/** ลบไฟล์แนบ */
export async function deleteAttachment(recordId: string, attachmentId: string): Promise<void> {
  if (env.useMock) return (await mock()).deleteAttachment(recordId, attachmentId)
  // TODO: DELETE /records/:id/attachments/:attachmentId
}
