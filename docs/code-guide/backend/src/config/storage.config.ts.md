# `backend/src/config/storage.config.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/storage.config.ts`](../../../../../backend/src/config/storage.config.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งที่เก็บไฟล์แนบ — ใช้แบบ nfs (NAS ที่ต่อกับ Server — ADR-0004) ส่วน s3 เผื่อไว้เท่านั้น ไม่ได้ใช้

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/config/index.ts`](index.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** File Storage: nfs = NAS ที่ต่อกับ Server (ใช้ตัวนี้ — ADR-0004); s3 เผื่อไว้เท่านั้น ไม่ได้ใช้ */
```

คอมเมนต์: nfs = NAS ที่ต่อกับ Server คือตัวที่ใช้จริง (ADR-0004) ส่วน s3 เผื่อไว้เท่านั้น ไม่ได้ใช้

**บรรทัด 2**

```ts
export const storageConfig = {
```

เริ่มตัวแปร

**บรรทัด 3**

```ts
  provider: (process.env.FILE_STORAGE_PROVIDER ?? 'nfs') as 'nfs' | 's3',
```

ชนิดที่เก็บ (ค่าเริ่มต้น nfs)

**บรรทัด 4**

```ts
  root: process.env.FILE_STORAGE_ROOT ?? './uploads',
```

โฟลเดอร์ราก (กรณี nfs)

**บรรทัด 5–7**

```ts
  s3Endpoint: process.env.S3_ENDPOINT ?? '',
  s3Bucket: process.env.S3_BUCKET ?? '',
  s3Region: process.env.S3_REGION ?? '',
```

ที่อยู่ ชื่อถัง ภูมิภาค (กรณี s3)

**บรรทัด 8**

```ts
};
```

ปิดตัวแปร
