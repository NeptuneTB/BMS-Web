/** File Storage: nfs (ค่าเริ่มต้น) หรือ s3 (S3-compatible ภายในองค์กร) */
export const storageConfig = {
  provider: (process.env.FILE_STORAGE_PROVIDER ?? 'nfs') as 'nfs' | 's3',
  root: process.env.FILE_STORAGE_ROOT ?? './uploads',
  s3Endpoint: process.env.S3_ENDPOINT ?? '',
  s3Bucket: process.env.S3_BUCKET ?? '',
  s3Region: process.env.S3_REGION ?? '',
};
