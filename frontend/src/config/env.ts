/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   อ่านค่าตั้งจากไฟล์ .env มาเก็บเป็นตัวแปรเดียว (env) ให้ทั้งเว็บใช้ เช่น useMock (ใช้ข้อมูลจำลองไหม),
 *   authEnabled (บังคับล็อกอินไหม)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - api/attachments.api.ts
 *   - api/auth.api.ts
 *   - api/client.ts
 *   - api/equipment.api.ts
 *   - api/inspections.api.ts
 *   - api/notifications.api.ts
 *   - api/profile.api.ts
 *   - api/users.api.ts
 *   - app/router/ProtectedRoute.tsx
 *   - hooks/usePermission.ts
 *   - mocks/handlers.ts
 * ── จบคู่มือไฟล์ ──
 */
/** ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  appName: import.meta.env.VITE_APP_NAME ?? 'BMS',
  timezone: import.meta.env.VITE_TIMEZONE ?? 'Asia/Bangkok',
  /**
   * true = บังคับล็อกอิน + ตรวจสิทธิ์ตามบทบาท
   * false (ค่าเริ่มต้นช่วงยังไม่มี backend) = เปิดดูทุกหน้า/ทุกปุ่มได้โดยไม่ต้องล็อกอิน
   */
  authEnabled: import.meta.env.VITE_AUTH_ENABLED === 'true',
  /**
   * true (ค่าเริ่มต้นตอนนี้) = ใช้ API จำลองใน src/mocks (ข้อมูลอยู่ใน localStorage ของเบราว์เซอร์)
   * false = เรียก backend จริง
   */
  useMock: (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true',
}
