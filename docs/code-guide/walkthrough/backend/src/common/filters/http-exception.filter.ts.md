# `backend/src/common/filters/http-exception.filter.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/filters/http-exception.filter.ts`](../../../../../../../backend/src/common/filters/http-exception.filter.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ด่านจับข้อผิดพลาดกลาง — แปลง error ทุกชนิดเป็นรูปแบบเดียวกันก่อนตอบหน้าเว็บ และไม่เปิดเผยรายละเอียดภายใน — ยังไม่ได้ทำ (main.ts ติดตั้งไว้แล้ว)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
```

ดึงป้าย @Catch และชนิดข้อมูล

**บรรทัด 13**

```ts
/** แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace) */
```

คอมเมนต์

**บรรทัด 14**

```ts
@Catch()
```

@Catch() ไม่ระบุชนิด = จับข้อผิดพลาดทุกชนิด

**บรรทัด 15**

```ts
export class HttpExceptionFilter implements ExceptionFilter {
```

ประกาศ class HttpExceptionFilter

**บรรทัด 16**

```ts
  catch(exception: unknown, host: ArgumentsHost) {
```

ฟังก์ชัน catch — ทำงานเมื่อเกิดข้อผิดพลาด

**บรรทัด 17**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 18–19**

```ts
  }
}
```

ปิด
