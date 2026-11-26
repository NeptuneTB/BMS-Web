# `backend/src/common/filters/http-exception.filter.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/filters/`](README.md) · ไฟล์จริง: [`backend/src/common/filters/http-exception.filter.ts`](../../../../../../backend/src/common/filters/http-exception.filter.ts) · 50 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวจัดการ error กลาง: แปลง error ทุกชนิดเป็นรูปแบบเดียวกัน ไม่เปิดเผยรายละเอียดภายใน (stack trace) และบันทึก log เมื่อเป็น error ของระบบ

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/dto/error-response.dto.ts`](../dto/error-response.dto.ts.md) — `ErrorResponse`
- [`backend/src/common/filters/prisma-exception.filter.ts`](prisma-exception.filter.ts.md) — `fromPrismaError`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/main.ts`](../../main.ts.md)
- [`backend/test/app.e2e-spec.ts`](../../../test/app.e2e-spec.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `HttpExceptionFilter`

Class · export · [บรรทัด 14](../../../../../../backend/src/common/filters/http-exception.filter.ts#L14)

```ts
export class HttpExceptionFilter implements ExceptionFilter
```

แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace ให้หน้าเว็บ)

#### `HttpExceptionFilter.catch`

method · [บรรทัด 18](../../../../../../backend/src/common/filters/http-exception.filter.ts#L18)

```ts
catch(raw: unknown, host: ArgumentsHost)
```
