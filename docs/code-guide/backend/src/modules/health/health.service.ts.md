# `backend/src/modules/health/health.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/health/`](README.md) · ไฟล์จริง: [`backend/src/modules/health/health.service.ts`](../../../../../../backend/src/modules/health/health.service.ts) · 69 บรรทัด

## ไฟล์นี้ทำอะไร

ตรวจทีละส่วนพร้อมกันว่าใช้งานได้: query ฐานข้อมูล (SELECT 1), ping Redis, ตรวจว่าเข้าถึงโฟลเดอร์ NAS ได้

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/redis.config.ts`](../../config/redis.config.ts.md) — `redisConfig`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](../../integrations/file-storage/nfs-storage.service.ts.md) — `NfsStorageService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `ioredis`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/health/health.controller.ts`](health.controller.ts.md)
- [`backend/src/modules/health/health.module.ts`](health.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `HealthService`

Service / Provider · export · [บรรทัด 10](../../../../../../backend/src/modules/health/health.service.ts#L10)

```ts
export class HealthService
```

Health check (API / DB / Redis / ที่เก็บไฟล์ NAS)

#### `HealthService.check`

method · [บรรทัด 18](../../../../../../backend/src/modules/health/health.service.ts#L18)

```ts
async check()
```

ตรวจทุกส่วน — ok = ทุกส่วนทำงาน

#### `HealthService.checkDatabase`

method · [บรรทัด 33](../../../../../../backend/src/modules/health/health.service.ts#L33)

```ts
async checkDatabase(): Promise<Check>
```

#### `HealthService.checkRedis`

method · [บรรทัด 42](../../../../../../backend/src/modules/health/health.service.ts#L42)

```ts
async checkRedis(): Promise<Check>
```

#### `HealthService.checkStorage`

method · [บรรทัด 60](../../../../../../backend/src/modules/health/health.service.ts#L60)

```ts
async checkStorage(): Promise<Check>
```
