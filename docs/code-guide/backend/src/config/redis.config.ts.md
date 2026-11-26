# `backend/src/config/redis.config.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/redis.config.ts`](../../../../../backend/src/config/redis.config.ts) · 7 บรรทัด

## ไฟล์นี้ทำอะไร

ที่อยู่ Redis (host / port) สำหรับคิวงาน BullMQ

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/config/index.ts`](index.ts.md)
- [`backend/src/modules/health/health.service.ts`](../modules/health/health.service.ts.md)
- [`backend/src/worker/outbox-dispatcher.service.ts`](../worker/outbox-dispatcher.service.ts.md)
- [`backend/src/worker/scheduler.service.ts`](../worker/scheduler.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `redisConfig`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../backend/src/config/redis.config.ts#L2)

```ts
export const redisConfig = {
```

การเชื่อมต่อ Redis (BullMQ)
