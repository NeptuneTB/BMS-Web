import { KNOWN_FILE_TYPES } from '../common/validators/file-type.validator.ts';

const nodeEnv = process.env.NODE_ENV ?? 'development';

/** 'pdf, .DOCX ,zip' -> ['pdf', 'docx', 'zip'] */
function parseList(v: string) {
  return [
    ...new Set(
      v
        .split(',')
        .map((x) => x.trim().toLowerCase().replace(/^\./, ''))
        .filter(Boolean),
    ),
  ];
}

export const appConfig = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: Number(process.env.PORT ?? 3000),
  apiPrefix: process.env.API_PREFIX ?? 'api/v1',
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
  timezone: process.env.APP_TIMEZONE ?? 'Asia/Bangkok',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
  sessionCookie: process.env.SESSION_COOKIE ?? 'bms_session',
  cookieSecure: process.env.COOKIE_SECURE === 'true',
  loginMaxFailures: Number(process.env.LOGIN_MAX_FAILURES ?? 5),
  loginLockMinutes: Number(process.env.LOGIN_LOCK_MINUTES ?? 15),
  passwordMinLength: Number(process.env.PASSWORD_MIN_LENGTH ?? 6),
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 20),
  uploadFileExtensions: parseList(
    process.env.UPLOAD_FILE_EXTENSIONS ??
      'pdf,doc,docx,xls,xlsx,ppt,pptx,csv,txt,zip',
  ),
  databaseUrl: process.env.DATABASE_URL ?? '',
  swaggerEnabled:
    (process.env.SWAGGER_ENABLED ??
      (nodeEnv === 'production' ? 'false' : 'true')) === 'true',
};

/** ตรวจค่าตั้งก่อนเปิดระบบ (ค่าผิดรูปแบบ → หยุดทันที, ค่าอันตรายบนเครื่องจริง) */
export function assertSafeConfig() {
  if (!Number.isInteger(appConfig.passwordMinLength) || appConfig.passwordMinLength < 1)
    throw new Error('PASSWORD_MIN_LENGTH ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  const unknown = appConfig.uploadFileExtensions.filter(
    (e) => !(e in KNOWN_FILE_TYPES),
  );
  if (unknown.length)
    throw new Error(
      `UPLOAD_FILE_EXTENSIONS มีนามสกุลที่ระบบตรวจเนื้อไฟล์ไม่ได้: ${unknown.join(', ')} (รองรับ: ${Object.keys(KNOWN_FILE_TYPES).join(', ')})`,
    );
  if (!appConfig.isProduction) return;
  if (appConfig.jwtSecret === 'change-me' || appConfig.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET ต้องตั้งและยาวอย่างน้อย 32 ตัวอักษรบนเครื่องจริง');
  }
}
