import { Injectable } from '@nestjs/common';

/** Import / Export ข้อมูลหลัก (Excel / CSV) */
@Injectable()
export class DataTransferService {
  /** Import อุปกรณ์จาก Excel/CSV */
  async importEquipment(file: unknown, actorId: string) {
    // TODO
  }

  /** ตรวจไฟล์ก่อน import (dry-run) */
  async validateImport(file: unknown, kind: string) {
    // TODO
  }

  /** Export ข้อมูลหลัก */
  async exportMasterData(kind: string) {
    // TODO
  }

  /** ไฟล์แม่แบบสำหรับ import */
  async downloadTemplate(kind: string) {
    // TODO
  }
}
