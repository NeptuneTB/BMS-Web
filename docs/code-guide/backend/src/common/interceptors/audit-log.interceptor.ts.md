# `backend/src/common/interceptors/audit-log.interceptor.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/interceptors/`](README.md) · ไฟล์จริง: [`backend/src/common/interceptors/audit-log.interceptor.ts`](../../../../../../backend/src/common/interceptors/audit-log.interceptor.ts)

## ไฟล์นี้ทำอะไร

ด่านดักผ่านที่จะบันทึก audit log อัตโนมัติเมื่อมีการเปลี่ยนข้อมูล — ยังไม่ได้ทำ (ปล่อยผ่าน)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของด่านดักผ่าน

**บรรทัด 3**

```ts
/** บันทึก Audit Log อัตโนมัติสำหรับ endpoint ที่เปลี่ยนข้อมูล */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class AuditLogInterceptor implements NestInterceptor {
```

ประกาศ class AuditLogInterceptor

**บรรทัด 6**

```ts
  intercept(context: ExecutionContext, next: CallHandler) {
```

ฟังก์ชัน intercept — ทำงานทุกคำขอที่ผ่านด่านนี้

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8**

```ts
    return next.handle();
```

ปล่อยให้คำขอทำงานต่อตามปกติ

**บรรทัด 9–10**

```ts
  }
}
```

ปิด
