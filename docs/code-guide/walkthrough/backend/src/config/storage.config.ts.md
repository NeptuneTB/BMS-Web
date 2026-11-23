# `backend/src/config/storage.config.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/config/storage.config.ts`](../../../../../../backend/src/config/storage.config.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ค่าตั้งที่เก็บไฟล์แนบ — เลือกแบบ nfs (โฟลเดอร์บนเครื่อง/NAS) หรือ s3 (ที่เก็บแบบ S3 เช่น Cloudflare R2 ที่ยังรออนุมัติ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** File Storage: nfs (ค่าเริ่มต้น) หรือ s3 (S3-compatible ภายในองค์กร) */
```

คอมเมนต์

**บรรทัด 12**

```ts
export const storageConfig = {
```

เริ่มตัวแปร

**บรรทัด 13**

```ts
  provider: (process.env.FILE_STORAGE_PROVIDER ?? 'nfs') as 'nfs' | 's3',
```

ชนิดที่เก็บ (ค่าเริ่มต้น nfs)

**บรรทัด 14**

```ts
  root: process.env.FILE_STORAGE_ROOT ?? './uploads',
```

โฟลเดอร์ราก (กรณี nfs)

**บรรทัด 15–17**

```ts
  s3Endpoint: process.env.S3_ENDPOINT ?? '',
  s3Bucket: process.env.S3_BUCKET ?? '',
  s3Region: process.env.S3_REGION ?? '',
```

ที่อยู่ ชื่อถัง ภูมิภาค (กรณี s3)

**บรรทัด 18**

```ts
};
```

ปิดตัวแปร
