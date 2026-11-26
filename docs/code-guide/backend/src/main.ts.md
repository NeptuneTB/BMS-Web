# `backend/src/main.ts`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/main.ts`](../../../../backend/src/main.ts) · 32 บรรทัด

## ไฟล์นี้ทำอะไร

จุดเริ่มต้นของ API: ตรวจค่าตั้ง สร้างแอป NestJS ตั้ง prefix /api/v1, security headers, CORS, ตัวตรวจข้อมูลและตัวจัดการ error กลาง, Swagger (ถ้าเปิด) แล้วเปิดรอคำขอที่พอร์ต 3000

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/app.module.ts`](app.module.ts.md) — `AppModule`
- [`backend/src/config/app.config.ts`](config/app.config.ts.md) — `appConfig`, `assertSafeConfig`
- [`backend/src/common/filters/http-exception.filter.ts`](common/filters/http-exception.filter.ts.md) — `HttpExceptionFilter`
- [`backend/src/config/swagger.ts`](config/swagger.ts.md) — `setupSwagger`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `bootstrap`

ฟังก์ชัน · [บรรทัด 10](../../../../backend/src/main.ts#L10)

```ts
async function bootstrap()
```

### `await bootstrap();`

คำสั่งเริ่มทำงาน · [บรรทัด 31](../../../../backend/src/main.ts#L31)

```ts
await bootstrap();
```
