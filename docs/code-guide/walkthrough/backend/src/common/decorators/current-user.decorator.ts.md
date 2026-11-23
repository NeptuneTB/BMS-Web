# `backend/src/common/decorators/current-user.decorator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/decorators/current-user.decorator.ts`](../../../../../../../backend/src/common/decorators/current-user.decorator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้าย @CurrentUser() ใส่ในพารามิเตอร์ของ controller เพื่อหยิบ "ผู้ใช้ที่ส่งคำขอนี้" — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
```

ดึงตัวสร้างป้ายสำหรับพารามิเตอร์

**บรรทัด 12**

```ts
/** ดึงบัญชีที่ล็อกอินอยู่จาก request */
```

คอมเมนต์

**บรรทัด 13**

```ts
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
```

สร้างป้าย CurrentUser

**บรรทัด 14**

```ts
  // TODO
```

ยังไม่ได้ทำ

**บรรทัด 15**

```ts
  void ctx;
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 16**

```ts
});
```

ปิด
