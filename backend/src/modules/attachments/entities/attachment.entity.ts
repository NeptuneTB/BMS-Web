/** ไฟล์แนบที่ส่งให้หน้าเว็บ (หน้าเว็บสร้าง URL ดาวน์โหลดจาก id เอง) */
export interface AttachmentDto {
  id: string;
  name: string;
  mime: string;
  size: number;
}
