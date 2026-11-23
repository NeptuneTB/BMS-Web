# `backend/src/config/redis.config.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/config/redis.config.ts`](../../../../../../backend/src/config/redis.config.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

ค่าตั้งการเชื่อม Redis (ที่พักคิวงานของ Worker)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** การเชื่อมต่อ Redis (BullMQ) */
```

คอมเมนต์

**บรรทัด 12**

```ts
export const redisConfig = {
```

เริ่มตัวแปร

**บรรทัด 13**

```ts
  host: process.env.REDIS_HOST ?? '127.0.0.1',
```

ที่อยู่เครื่อง Redis

**บรรทัด 14**

```ts
  port: Number(process.env.REDIS_PORT ?? 6379),
```

พอร์ต

**บรรทัด 15**

```ts
  password: process.env.REDIS_PASSWORD || undefined,
```

รหัสผ่าน (ว่าง = ไม่ใช้รหัส)

**บรรทัด 16**

```ts
};
```

ปิดตัวแปร
