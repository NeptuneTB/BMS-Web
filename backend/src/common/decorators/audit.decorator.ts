/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ป้ายติด endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร)
 *
 * ยังไม่มีไฟล์อื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ หรือเป็นจุดเริ่มต้นของโปรแกรม)
 * ── จบคู่มือไฟล์ ──
 */
import { SetMetadata } from '@nestjs/common';

export const AUDIT_KEY = 'audit';
/** ระบุ action / entity สำหรับ AuditLogInterceptor เช่น @Audit('UPDATE', 'equipment') */
export const Audit = (action: string, entityType: string) => SetMetadata(AUDIT_KEY, { action, entityType });
