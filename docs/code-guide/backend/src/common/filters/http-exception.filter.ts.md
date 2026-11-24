# `backend/src/common/filters/http-exception.filter.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/filters/`](README.md) · ไฟล์จริง: [`backend/src/common/filters/http-exception.filter.ts`](../../../../../../backend/src/common/filters/http-exception.filter.ts)

## ไฟล์นี้ทำอะไร

ด่านจับข้อผิดพลาดกลาง — แปลง error ทุกชนิดเป็นรูปแบบเดียวกันก่อนตอบหน้าเว็บ และไม่เปิดเผยรายละเอียดภายใน — ยังไม่ได้ทำ (main.ts ติดตั้งไว้แล้ว)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/main.ts`](../../main.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
```

ดึงป้าย @Catch และชนิดข้อมูล

**บรรทัด 3**

```ts
/** แปลง Error ทุกชนิดเป็น Error Response Format กลาง (ไม่เปิดเผย stack trace) */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Catch()
```

@Catch() ไม่ระบุชนิด = จับข้อผิดพลาดทุกชนิด

**บรรทัด 5**

```ts
export class HttpExceptionFilter implements ExceptionFilter {
```

ประกาศ class HttpExceptionFilter

**บรรทัด 6**

```ts
  catch(exception: unknown, host: ArgumentsHost) {
```

ฟังก์ชัน catch — ทำงานเมื่อเกิดข้อผิดพลาด

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8–9**

```ts
  }
}
```

ปิด
