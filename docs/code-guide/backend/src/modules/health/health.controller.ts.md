# `backend/src/modules/health/health.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/health/`](README.md) · ไฟล์จริง: [`backend/src/modules/health/health.controller.ts`](../../../../../../backend/src/modules/health/health.controller.ts) · 20 บรรทัด

## ไฟล์นี้ทำอะไร

API GET /health (ไม่ต้องล็อกอิน): ตอบสถานะ API / ฐานข้อมูล / Redis / ที่เก็บไฟล์ — ใช้กับ Monitoring และ bms.sh status

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/decorators/public.decorator.ts`](../../common/decorators/public.decorator.ts.md) — `Public`
- [`backend/src/modules/health/health.service.ts`](health.service.ts.md) — `HealthService`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/health/health.module.ts`](health.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `HealthController`

Controller (รับคำขอ API) · export · [บรรทัด 7](../../../../../../backend/src/modules/health/health.controller.ts#L7)

```ts
export class HealthController
```

Health check (API / DB / Redis / Storage) — /health (ไม่ต้องล็อกอิน ไม่เปิดเผยรายละเอียด error)

#### `HealthController.check`

method · [บรรทัด 12](../../../../../../backend/src/modules/health/health.controller.ts#L12)

**API:** `GET /api/v1/health` (ไม่ต้องล็อกอิน)

```ts
async check()
```
