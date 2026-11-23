/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเอง (เช่น งานที่ไม่ได้รับมอบหมาย)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจขอบเขตข้อมูล (Team / Assigned work — ระบบใช้องค์กรเดียว ไม่มี Site/Building) กัน IDOR */
@Injectable()
export class DataScopeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    return true;
  }
}
