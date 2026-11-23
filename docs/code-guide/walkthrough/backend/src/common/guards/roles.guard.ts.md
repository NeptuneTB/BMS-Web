# `backend/src/common/guards/roles.guard.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/guards/roles.guard.ts`](../../../../../../../backend/src/common/guards/roles.guard.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ยามตรวจบทบาทตามป้าย @Roles() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของยาม

**บรรทัด 12**

```ts
/** ตรวจบทบาทตาม @Roles() */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class RolesGuard implements CanActivate {
```

ประกาศ class RolesGuard

**บรรทัด 15**

```ts
  canActivate(context: ExecutionContext): boolean {
```

ฟังก์ชันตัดสิน

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17**

```ts
    void context;
```

แตะค่าไว้

**บรรทัด 18**

```ts
    return true;
```

ปล่อยผ่านเสมอ

**บรรทัด 19–20**

```ts
  }
}
```

ปิด
