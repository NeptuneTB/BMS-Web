/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "ข้อมูลตั้งต้น" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก
 *   repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/seed/seed.controller.ts
 *   - modules/seed/seed.module.ts
 * ── จบคู่มือไฟล์ ──
 */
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
