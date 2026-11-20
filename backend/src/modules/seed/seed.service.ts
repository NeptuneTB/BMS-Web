import { Injectable } from '@nestjs/common';

/** สร้างข้อมูลตัวอย่าง (Reset demo data) */
@Injectable()
export class SeedService {
  /** สร้างบัญชี / อุปกรณ์ / รายการตัวอย่าง อิงเดือนปัจจุบัน */
  async buildSeed() {
    // TODO
  }

  /** สร้างผลตรวจสมมติของฟอร์มไฟฟ้า */
  seedInspection(form: unknown[], done: boolean) {
    // TODO
  }

  /** สร้างลายเซ็นสมมติ (SVG) จากชื่อ */
  signatureSvg(name: string) {
    // TODO
  }

  /** ล้างข้อมูลแล้ว seed ใหม่ (เฉพาะ Admin ระดับ 1) */
  async resetDemo() {
    // TODO
  }
}
