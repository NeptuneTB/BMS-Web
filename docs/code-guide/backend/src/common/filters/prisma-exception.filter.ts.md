# `backend/src/common/filters/prisma-exception.filter.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/filters/`](README.md) · ไฟล์จริง: [`backend/src/common/filters/prisma-exception.filter.ts`](../../../../../../backend/src/common/filters/prisma-exception.filter.ts)

## ไฟล์นี้ทำอะไร

ด่านจับข้อผิดพลาดจากฐานข้อมูล (เช่น ข้อมูลซ้ำ / อ้างอิงไม่เจอ) แปลงเป็นข้อความ HTTP ที่เหมาะสม — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 3**

```ts
/** แปลง Error จาก Prisma (unique / FK / not found) เป็น HTTP error ที่เหมาะสม */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Catch()
```

จับข้อผิดพลาดทุกชนิด

**บรรทัด 5**

```ts
export class PrismaExceptionFilter implements ExceptionFilter {
```

ประกาศ class PrismaExceptionFilter

**บรรทัด 6**

```ts
  catch(exception: unknown, host: ArgumentsHost) {
```

ฟังก์ชัน catch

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
