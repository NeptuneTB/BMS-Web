/*
 * คู่มือไฟล์ (สร้างโดย scripts/code-guide.mjs — แก้คำอธิบายที่ docs/code-guide/descriptions.json แล้วรัน node scripts/code-guide.mjs)
 *
 * ไฟล์นี้ทำอะไร:
 *   ค่าตั้งที่เก็บไฟล์แนบ (ยังไม่เลือกผู้ให้บริการ — Cloudflare R2 รออนุมัติ)
 *
 * ไฟล์ที่เรียกใช้ไฟล์นี้:
 *   - config/index.ts
 * ── จบคู่มือไฟล์ ──
 */
/** File Storage: nfs (ค่าเริ่มต้น) หรือ s3 (S3-compatible ภายในองค์กร) */
export const storageConfig = {
  provider: (process.env.FILE_STORAGE_PROVIDER ?? 'nfs') as 'nfs' | 's3',
  root: process.env.FILE_STORAGE_ROOT ?? './uploads',
  s3Endpoint: process.env.S3_ENDPOINT ?? '',
  s3Bucket: process.env.S3_BUCKET ?? '',
  s3Region: process.env.S3_REGION ?? '',
};
