/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   หน้า UPS — เรียก CategoryPage พร้อมบอกว่าเป็นหมวด UPS
 *
 * ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้:
 *   - pages/category/CategoryPage.tsx
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - app/router/routes.tsx
 * ── จบคู่มือไฟล์ ──
 */
import CategoryPage from '../category/CategoryPage'

/** หน้า Ups */
export default function Ups() {
  return <CategoryPage cat="ups" />
}
