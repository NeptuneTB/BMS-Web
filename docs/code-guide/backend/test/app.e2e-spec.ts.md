# `backend/test/app.e2e-spec.ts`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/test/`](README.md) · ไฟล์จริง: [`backend/test/app.e2e-spec.ts`](../../../../backend/test/app.e2e-spec.ts) · 83 บรรทัด

## ไฟล์นี้ทำอะไร

ทดสอบ API ทั้งระบบ: health, ล็อกอิน / ออก, ต้องล็อกอินก่อน, สิทธิ์ตามบทบาท (ต้องมีฐานข้อมูลและ Redis จริง)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/app.module.ts`](../src/app.module.ts.md) — `AppModule`
- [`backend/src/common/filters/http-exception.filter.ts`](../src/common/filters/http-exception.filter.ts.md) — `HttpExceptionFilter`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `@nestjs/testing`, `supertest`, `supertest/types.js`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `describe('BMS API (e2e)', () => {`

ชุดทดสอบ · [บรรทัด 8](../../../../backend/test/app.e2e-spec.ts#L8)

```ts
describe('BMS API (e2e)', () => {
```
