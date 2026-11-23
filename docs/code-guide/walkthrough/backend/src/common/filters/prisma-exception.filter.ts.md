# `backend/src/common/filters/prisma-exception.filter.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/filters/prisma-exception.filter.ts`](../../../../../../../backend/src/common/filters/prisma-exception.filter.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ด่านจับข้อผิดพลาดจากฐานข้อมูล (เช่น ข้อมูลซ้ำ / อ้างอิงไม่เจอ) แปลงเป็นข้อความ HTTP ที่เหมาะสม — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 12**

```ts
/** แปลง Error จาก Prisma (unique / FK / not found) เป็น HTTP error ที่เหมาะสม */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Catch()
```

จับข้อผิดพลาดทุกชนิด

**บรรทัด 14**

```ts
export class PrismaExceptionFilter implements ExceptionFilter {
```

ประกาศ class PrismaExceptionFilter

**บรรทัด 15**

```ts
  catch(exception: unknown, host: ArgumentsHost) {
```

ฟังก์ชัน catch

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17–18**

```ts
  }
}
```

ปิด
