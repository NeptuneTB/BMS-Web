/**
 * กฎตรวจข้อมูลที่ต้องตรงกันทั้งสองฝั่ง — หน้าเว็บตรวจเพื่อแจ้งผู้ใช้ทันที, backend ตรวจซ้ำเสมอ (DTO + class-validator)
 * ค่าที่ตั้งได้ตามเครื่อง (รหัสผ่านขั้นต่ำ / ขนาดและนามสกุลไฟล์) อยู่ใน .env ของ backend — หน้าเว็บอ่านผ่าน GET /client-config
 */

/** วันที่ของงาน */
export const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Username: a-z A-Z 0-9 _ . - ยาว 3–50 */
export const USERNAME_RE = /^[A-Za-z0-9_.-]{3,50}$/;
export const USERNAME_HINT = 'Username ต้องยาว 3–50 ตัวอักษร (a-z, 0-9, _ . -)';

/** ส่วนที่แก้ได้ของอุปกรณ์ (Model / S/N / ตำแหน่ง) */
export const EQUIPMENT_LIMITS = { model: 100, sn: 60, location: 200 } as const;
/** S/N ห้ามมีช่องว่าง */
export const SN_RE = /^\S*$/;

/** ยืนยันอัตโนมัติได้นานสุด 90 วัน (ชั่วโมง) */
export const MAX_AUTO_CONFIRM_HOURS = 24 * 90;
/** รอบตรวจ: ทุกกี่หน่วยได้มากสุด */
export const MAX_RECURRENCE_INTERVAL = 365;
