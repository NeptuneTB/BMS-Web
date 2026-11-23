/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   รวมแบบฟอร์มตรวจไฟฟ้าทั้ง 3 แบบไว้ที่เดียว
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - modules/equipment/data/forms/form-hv.data.ts
 *   - modules/equipment/data/forms/form-mdb.data.ts
 *   - modules/equipment/data/forms/form-trafo.data.ts
 * ── จบคู่มือไฟล์ ──
 */
import { FORM_TRAFO } from './form-trafo.data.ts';
import { FORM_MDB } from './form-mdb.data.ts';
import { FORM_HV } from './form-hv.data.ts';

/** ฟอร์มตรวจสอบตามชนิด (std ไม่มีฟอร์มตรวจสอบ) */
export const FORMS = { trafo: FORM_TRAFO, mdb: FORM_MDB, hv: FORM_HV };
