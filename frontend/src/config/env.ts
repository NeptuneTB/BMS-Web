/** ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  appName: import.meta.env.VITE_APP_NAME ?? 'BMS',
  timezone: import.meta.env.VITE_TIMEZONE ?? 'Asia/Bangkok',
  /**
   * true = บังคับล็อกอิน + ตรวจสิทธิ์ตามบทบาท
   * false (ค่าเริ่มต้นตอนใช้ข้อมูลจำลอง) = เปิดดูทุกหน้า/ทุกปุ่มได้โดยไม่ต้องล็อกอิน
   * ต่อ backend จริง (VITE_USE_MOCK=false) บังคับล็อกอินเสมอ ไม่สนค่านี้
   */
  authEnabled: import.meta.env.VITE_AUTH_ENABLED === 'true' || (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'true',
  /**
   * true (ค่าเริ่มต้นตอนนี้) = ใช้ API จำลองใน src/mocks (ข้อมูลอยู่ใน localStorage ของเบราว์เซอร์)
   * false = เรียก backend จริง
   */
  useMock: (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true',
}
