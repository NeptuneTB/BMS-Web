# `backend/src/common/interceptors/logging.interceptor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/interceptors/`](README.md) · ไฟล์จริง: [`backend/src/common/interceptors/logging.interceptor.ts`](../../../../../../backend/src/common/interceptors/logging.interceptor.ts)

## ไฟล์นี้ทำอะไร

ด่านดักผ่านที่จะเขียน log คำขอ/คำตอบ และเวลาที่ใช้ — ยังไม่ได้ทำ (ปล่อยผ่าน)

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
/** Log request/response + latency */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class LoggingInterceptor implements NestInterceptor {
```

ประกาศ class LoggingInterceptor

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
