# `backend/src/common/interceptors/audit-log.interceptor.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/interceptors/audit-log.interceptor.ts`](../../../../../../../backend/src/common/interceptors/audit-log.interceptor.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ด่านดักผ่านที่จะบันทึก audit log อัตโนมัติเมื่อมีการเปลี่ยนข้อมูล — ยังไม่ได้ทำ (ปล่อยผ่าน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของด่านดักผ่าน

**บรรทัด 12**

```ts
/** บันทึก Audit Log อัตโนมัติสำหรับ endpoint ที่เปลี่ยนข้อมูล */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class AuditLogInterceptor implements NestInterceptor {
```

ประกาศ class AuditLogInterceptor

**บรรทัด 15**

```ts
  intercept(context: ExecutionContext, next: CallHandler) {
```

ฟังก์ชัน intercept — ทำงานทุกคำขอที่ผ่านด่านนี้

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17**

```ts
    return next.handle();
```

ปล่อยให้คำขอทำงานต่อตามปกติ

**บรรทัด 18–19**

```ts
  }
}
```

ปิด
