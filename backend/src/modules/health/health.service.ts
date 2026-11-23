/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานหลักของ "การตรวจว่าระบบยังทำงานปกติ" — เก็บกฎและขั้นตอนทางธุรกิจ (เช่น
 *   ตรวจเงื่อนไขก่อนบันทึก) แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/health/health.controller.ts
 *   - modules/health/health.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** Health check (API / DB / Redis / Storage) */
@Injectable()
export class HealthService {
  /** ตรวจทุกส่วน */
  async check() {
    // TODO
  }

  /** PostgreSQL */
  async checkDatabase() {
    // TODO
  }

  /** Redis */
  async checkRedis() {
    // TODO
  }

  /** File Storage */
  async checkStorage() {
    // TODO
  }
}
