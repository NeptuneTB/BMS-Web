import { Injectable } from '@nestjs/common';

/** ประมวลผลไฟล์: ย่อรูป / thumbnail / malware scan / ลบไฟล์กำพร้า — queue: QUEUES.fileProcessing */
@Injectable()
export class FileProcessingProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** สร้าง thumbnail */
  async makeThumbnail(attachmentId: string) {
    // TODO
  }

  /** สแกนไฟล์ตามนโยบาย */
  async scanMalware(attachmentId: string) {
    // TODO
  }

  /** ลบไฟล์ที่ไม่มี metadata */
  async cleanupOrphans() {
    // TODO
  }
}
