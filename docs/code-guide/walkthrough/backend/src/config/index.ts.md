# `backend/src/config/index.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/config/index.ts`](../../../../../../backend/src/config/index.ts) · [กลับหน้ารวม](../../../README.md)

## ภาพรวม

รวมค่าตั้งทุกหมวดไว้ที่เดียว ให้ไฟล์อื่น import จากที่นี่ได้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
export { appConfig } from './app.config.ts';
```

ส่งต่อค่าตั้งทั่วไป

**บรรทัด 14**

```ts
export { redisConfig } from './redis.config.ts';
```

ส่งต่อค่าตั้ง Redis

**บรรทัด 15**

```ts
export { storageConfig } from './storage.config.ts';
```

ส่งต่อค่าตั้งที่เก็บไฟล์
