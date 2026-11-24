# `backend/src/config/index.ts`

> [หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/index.ts`](../../../../../backend/src/config/index.ts)

## ไฟล์นี้ทำอะไร

รวมค่าตั้งทุกหมวดไว้ที่เดียว ให้ไฟล์อื่น import จากที่นี่ได้

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/config/app.config.ts`](app.config.ts.md)
- [`backend/src/config/redis.config.ts`](redis.config.ts.md)
- [`backend/src/config/storage.config.ts`](storage.config.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
export { appConfig } from './app.config.ts';
```

ส่งต่อค่าตั้งทั่วไป

**บรรทัด 2**

```ts
export { redisConfig } from './redis.config.ts';
```

ส่งต่อค่าตั้ง Redis

**บรรทัด 3**

```ts
export { storageConfig } from './storage.config.ts';
```

ส่งต่อค่าตั้งที่เก็บไฟล์
