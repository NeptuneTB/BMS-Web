/** ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  appName: import.meta.env.VITE_APP_NAME ?? 'BMS',
  timezone: import.meta.env.VITE_TIMEZONE ?? 'Asia/Bangkok',
  oidcIssuerUrl: import.meta.env.VITE_OIDC_ISSUER_URL ?? '',
  oidcClientId: import.meta.env.VITE_OIDC_CLIENT_ID ?? '',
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
