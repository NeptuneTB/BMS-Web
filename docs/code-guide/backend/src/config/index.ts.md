# `backend/src/config/index.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/index.ts`](../../../../../backend/src/config/index.ts) · 4 บรรทัด

## ไฟล์นี้ทำอะไร

รวมค่าตั้งทุกไฟล์ไว้ที่เดียวให้ import ง่าย

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/app.config.ts`](app.config.ts.md) — `appConfig`
- [`backend/src/config/redis.config.ts`](redis.config.ts.md) — `redisConfig`
- [`backend/src/config/storage.config.ts`](storage.config.ts.md) — `storageConfig`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `appConfig`

ส่งต่อ (re-export) · export · [บรรทัด 1](../../../../../backend/src/config/index.ts#L1)

```ts
export { appConfig } from './app.config.ts';
```

### `redisConfig`

ส่งต่อ (re-export) · export · [บรรทัด 2](../../../../../backend/src/config/index.ts#L2)

```ts
export { redisConfig } from './redis.config.ts';
```

### `storageConfig`

ส่งต่อ (re-export) · export · [บรรทัด 3](../../../../../backend/src/config/index.ts#L3)

```ts
export { storageConfig } from './storage.config.ts';
```
