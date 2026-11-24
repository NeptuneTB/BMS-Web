# `backend/src/config/redis.config.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/redis.config.ts`](../../../../../backend/src/config/redis.config.ts)

## ไฟล์นี้ทำอะไร

ค่าตั้งการเชื่อม Redis (ที่พักคิวงานของ Worker)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/config/index.ts`](index.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** การเชื่อมต่อ Redis (BullMQ) */
```

คอมเมนต์

**บรรทัด 2**

```ts
export const redisConfig = {
```

เริ่มตัวแปร

**บรรทัด 3**

```ts
  host: process.env.REDIS_HOST ?? '127.0.0.1',
```

ที่อยู่เครื่อง Redis

**บรรทัด 4**

```ts
  port: Number(process.env.REDIS_PORT ?? 6379),
```

พอร์ต

**บรรทัด 5**

```ts
  password: process.env.REDIS_PASSWORD || undefined,
```

รหัสผ่าน (ว่าง = ไม่ใช้รหัส)

**บรรทัด 6**

```ts
};
```

ปิดตัวแปร
