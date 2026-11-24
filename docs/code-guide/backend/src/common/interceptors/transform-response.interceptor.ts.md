# `backend/src/common/interceptors/transform-response.interceptor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/interceptors/`](README.md) · ไฟล์จริง: [`backend/src/common/interceptors/transform-response.interceptor.ts`](../../../../../../backend/src/common/interceptors/transform-response.interceptor.ts)

## ไฟล์นี้ทำอะไร

ด่านดักผ่านที่จะห่อคำตอบทุกครั้งให้อยู่ในรูปแบบเดียวกัน { data, meta } — ยังไม่ได้ทำ (ปล่อยผ่าน)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 3**

```ts
/** ห่อ response เป็นรูปแบบมาตรฐาน { data, meta } */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class TransformResponseInterceptor implements NestInterceptor {
```

ประกาศ class TransformResponseInterceptor

**บรรทัด 6**

```ts
  intercept(context: ExecutionContext, next: CallHandler) {
```

ฟังก์ชัน intercept

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8**

```ts
    return next.handle();
```

ปล่อยให้คำขอทำงานต่อ

**บรรทัด 9–10**

```ts
  }
}
```

ปิด
