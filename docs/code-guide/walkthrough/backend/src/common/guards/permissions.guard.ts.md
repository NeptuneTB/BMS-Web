# `backend/src/common/guards/permissions.guard.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/guards/permissions.guard.ts`](../../../../../../../backend/src/common/guards/permissions.guard.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ยามตรวจสิทธิ์ตามป้าย @RequirePermissions() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของยาม

**บรรทัด 12**

```ts
/** ตรวจ permission ตาม @RequirePermissions() */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class PermissionsGuard implements CanActivate {
```

ประกาศ class PermissionsGuard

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
    return true;
```

ปล่อยผ่านเสมอ

**บรรทัด 18–19**

```ts
  }
}
```

ปิด
