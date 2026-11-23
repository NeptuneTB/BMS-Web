/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ตรวจไฟล์ที่อัปโหลด (ชนิด ขนาด) ก่อนรับ
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

/** ตรวจไฟล์อัปโหลด: ขนาด / นามสกุล / MIME / file signature */
@Injectable()
export class FileValidationPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // TODO
    return value;
  }
}
