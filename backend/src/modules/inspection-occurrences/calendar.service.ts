/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตัวทำงานของปฏิทิน (รวมงานตามวัน) — ยังเป็น TODO
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - modules/inspection-occurrences/calendar.controller.ts
 *   - modules/inspection-occurrences/inspection-occurrences.module.ts
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable } from '@nestjs/common';

/** ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์ */
@Injectable()
export class CalendarService {
  /** วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ") */
  async getMonth(year: number, month: number, deviceId?: string) {
    // TODO
  }

  /** รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N) */
  async getDay(date: string, deviceId?: string) {
    // TODO
  }
}
