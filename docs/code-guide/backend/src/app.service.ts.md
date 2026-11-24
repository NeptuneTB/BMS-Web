# `backend/src/app.service.ts`

> [หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/app.service.ts`](../../../../backend/src/app.service.ts)

## ไฟล์นี้ทำอะไร

service ของหน้าแรก API — คืนข้อความ "Hello World!" (จากแม่แบบ)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.controller.spec.ts`](app.controller.spec.ts.md)
- [`backend/src/app.controller.ts`](app.controller.ts.md)
- [`backend/src/app.module.ts`](app.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 3**

```ts
@Injectable()
```

ป้าย @Injectable = ให้ NestJS สร้างและส่งต่อให้คนอื่นใช้ได้

**บรรทัด 4**

```ts
export class AppService {
```

ประกาศ class AppService

**บรรทัด 5–7**

```ts
  getHello(): string {
    return 'Hello World!';
  }
```

ฟังก์ชัน getHello คืนข้อความ "Hello World!"

**บรรทัด 8**

```ts
}
```

ปิด class
