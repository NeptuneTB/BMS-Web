export type AttachmentKind = 'image' | 'file'

/** ไฟล์แนบ (รูป / เอกสาร) */
export interface Attachment {
  id: string
  name: string
  mime: string
  size: number
  url?: string
}
