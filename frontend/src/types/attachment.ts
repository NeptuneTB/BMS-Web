/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   นิยามข้อมูลไฟล์แนบ (ชื่อ ชนิด ขนาด ที่อยู่สำหรับเปิดดู)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/attachments.api.ts
 *   - components/detail/report/DocCard.tsx
 *   - components/detail/report/DocList.tsx
 *   - components/detail/report/ImageCard.tsx
 *   - components/detail/report/ImageGrid.tsx
 *   - components/detail/report/ImageViewer.tsx
 *   - components/detail/sections/ReportSection.tsx
 *   - mocks/handlers.ts
 *   - types/record.ts
 * ── จบคู่มือไฟล์ ──
 */
export type AttachmentKind = 'image' | 'file'

/** ไฟล์แนบ (รูป / เอกสาร) */
export interface Attachment {
  id: string
  name: string
  mime: string
  size: number
  /** URL สำหรับแสดง/เปิดไฟล์ */
  url?: string
}
