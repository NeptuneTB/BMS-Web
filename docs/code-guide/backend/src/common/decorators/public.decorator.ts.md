# `backend/src/common/decorators/public.decorator.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/public.decorator.ts`](../../../../../../backend/src/common/decorators/public.decorator.ts) · 8 บรรทัด

## ไฟล์นี้ทำอะไร

@Public() — ป้ายบอกว่า endpoint นี้ไม่ต้องล็อกอิน (เช่น /health, /auth/login)

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/swagger`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/guards/auth.guard.ts`](../guards/auth.guard.ts.md)
- [`backend/src/modules/auth/auth.controller.ts`](../../modules/auth/auth.controller.ts.md)
- [`backend/src/modules/health/health.controller.ts`](../../modules/health/health.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `IS_PUBLIC_KEY`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 4](../../../../../../backend/src/common/decorators/public.decorator.ts#L4)

```ts
export const IS_PUBLIC_KEY = 'isPublic';
```

### `Public`

ฟังก์ชัน · export · [บรรทัด 6](../../../../../../backend/src/common/decorators/public.decorator.ts#L6)

```ts
export const Public = () =>
```

endpoint ที่ไม่ต้องล็อกอิน (เช่น health check) — เอกสาร API แสดงว่าไม่ต้องใช้ cookie
