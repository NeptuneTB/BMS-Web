/** File Storage: nfs = NAS ที่ต่อกับ Server (ใช้ตัวนี้ — ADR-0004); s3 เผื่อไว้เท่านั้น ไม่ได้ใช้ */
export const storageConfig = {
  provider: (process.env.FILE_STORAGE_PROVIDER ?? 'nfs') as 'nfs' | 's3',
  root: process.env.FILE_STORAGE_ROOT ?? './uploads',
  s3Endpoint: process.env.S3_ENDPOINT ?? '',
  s3Bucket: process.env.S3_BUCKET ?? '',
  s3Region: process.env.S3_REGION ?? '',
};
