/** ไฟล์แนบ (รูป / เอกสาร) ของรายการ */
export interface Attachment {
  id: string;
  recordId: string;
  kind: 'image' | 'file';
  name: string;
  mime: string;
  size: number;
  path: string; // ตำแหน่งไฟล์ใน UPLOAD_DIR / storage
  uploadedBy: string;
  uploadedAt: number;
}
