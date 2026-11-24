# `backend/src/common/interceptors/request-id.interceptor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/interceptors/`](README.md) · ไฟล์จริง: [`backend/src/common/interceptors/request-id.interceptor.ts`](../../../../../../backend/src/common/interceptors/request-id.interceptor.ts)

## ไฟล์นี้ทำอะไร

ด่านดักผ่านที่จะติดเลขประจำคำขอ (ใช้ตามรอยปัญหาใน log) — ยังไม่ได้ทำ (ปล่อยผ่าน)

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
/** สร้าง/ส่งต่อ Correlation (Request) ID */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class RequestIdInterceptor implements NestInterceptor {
```

ประกาศ class RequestIdInterceptor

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
