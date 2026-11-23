# `backend/src/common/interceptors/transform-response.interceptor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/interceptors/transform-response.interceptor.ts`](../../../../../../../backend/src/common/interceptors/transform-response.interceptor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ด่านดักผ่านที่จะห่อคำตอบทุกครั้งให้อยู่ในรูปแบบเดียวกัน { data, meta } — ยังไม่ได้ทำ (ปล่อยผ่าน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 12**

```ts
/** ห่อ response เป็นรูปแบบมาตรฐาน { data, meta } */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class TransformResponseInterceptor implements NestInterceptor {
```

ประกาศ class TransformResponseInterceptor

**บรรทัด 15**

```ts
  intercept(context: ExecutionContext, next: CallHandler) {
```

ฟังก์ชัน intercept

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17**

```ts
    return next.handle();
```

ปล่อยให้คำขอทำงานต่อ

**บรรทัด 18–19**

```ts
  }
}
```

ปิด
