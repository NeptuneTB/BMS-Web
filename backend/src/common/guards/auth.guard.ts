/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ยามหน้าประตู API: ตรวจว่าคำขอมาจากคนที่ล็อกอินแล้ว (token ถูกต้อง) ก่อนให้ผ่าน
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';

/** ตรวจ token ว่าล็อกอินแล้วและบัญชียังไม่ถูกระงับ */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // TODO
    void context;
    return true;
  }
}
