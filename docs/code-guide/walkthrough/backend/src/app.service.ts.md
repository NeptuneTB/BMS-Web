# `backend/src/app.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/app.service.ts`](../../../../../backend/src/app.service.ts) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

service ของหน้าแรก API — คืนข้อความ "Hello World!" (จากแม่แบบ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงป้าย @Injectable

**บรรทัด 15**

```ts
@Injectable()
```

ป้าย @Injectable = ให้ NestJS สร้างและส่งต่อให้คนอื่นใช้ได้

**บรรทัด 16**

```ts
export class AppService {
```

ประกาศ class AppService

**บรรทัด 17–19**

```ts
  getHello(): string {
    return 'Hello World!';
  }
```

ฟังก์ชัน getHello คืนข้อความ "Hello World!"

**บรรทัด 20**

```ts
}
```

ปิด class
