/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตรวจและแปลงช่วงวันที่จาก URL
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

/** แปลง from / to เป็นช่วงวันที่ (UTC) */
@Injectable()
export class ParseDateRangePipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // TODO
    return value;
  }
}
