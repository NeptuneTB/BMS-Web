/** ค่าตั้งระบบทั้งหมด อ่านจาก .env (ดู .env.example) */
const nodeEnv = process.env.NODE_ENV ?? 'development';

export const appConfig = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: Number(process.env.PORT ?? 3000),
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
  timezone: process.env.APP_TIMEZONE ?? 'Asia/Bangkok',
  /** รหัสลับเซ็น token ล็อกอิน — บนเครื่องจริงต้องยาวอย่างน้อย 32 ตัวอักษร */
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
  /** ชื่อ cookie เก็บ token (HttpOnly — JavaScript ฝั่งหน้าเว็บอ่านไม่ได้) */
  sessionCookie: process.env.SESSION_COOKIE ?? 'bms_session',
  /** ส่ง cookie เฉพาะ HTTPS — production เปิดเสมอ */
  cookieSecure:
    (process.env.COOKIE_SECURE ??
      (nodeEnv === 'production' ? 'true' : 'false')) === 'true',
  /** ล็อกอินผิดติดกันกี่ครั้งแล้วล็อกบัญชี / ล็อกกี่นาที */
  loginMaxFailures: Number(process.env.LOGIN_MAX_FAILURES ?? 5),
  loginLockMinutes: Number(process.env.LOGIN_LOCK_MINUTES ?? 15),
  /** รหัสผ่านยาวอย่างน้อย */
  passwordMinLength: Number(process.env.PASSWORD_MIN_LENGTH ?? 8),
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 20),
  databaseUrl: process.env.DATABASE_URL ?? '',
};

/** ตรวจค่าตั้งที่อันตรายก่อนเปิดระบบบนเครื่องจริง */
export function assertSafeConfig() {
  if (!appConfig.isProduction) return;
  if (appConfig.jwtSecret === 'change-me' || appConfig.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET ต้องตั้งและยาวอย่างน้อย 32 ตัวอักษรบนเครื่องจริง');
  }
  if (!appConfig.cookieSecure)
    throw new Error(
      'COOKIE_SECURE ต้องเป็น true บนเครื่องจริง (เว็บเปิดสู่ Internet ผ่าน HTTPS)',
    );
}
