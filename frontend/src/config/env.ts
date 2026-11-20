/** ค่าตั้งระบบฝั่งหน้าเว็บ อ่านจาก .env (VITE_*) — ห้ามใส่ secret */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api/v1',
  appName: import.meta.env.VITE_APP_NAME ?? 'BMS',
  timezone: import.meta.env.VITE_TIMEZONE ?? 'Asia/Bangkok',
  oidcIssuerUrl: import.meta.env.VITE_OIDC_ISSUER_URL ?? '',
  oidcClientId: import.meta.env.VITE_OIDC_CLIENT_ID ?? '',
}
