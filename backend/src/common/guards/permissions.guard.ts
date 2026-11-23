/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ยามตรวจสิทธิ์รายข้อ (เช่น ต้องมีสิทธิ์แก้อุปกรณ์) ก่อนให้ผ่าน
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจ permission ตาม @RequirePermissions() */
@Injectable()
export class PermissionsGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    return true;
  }
}
