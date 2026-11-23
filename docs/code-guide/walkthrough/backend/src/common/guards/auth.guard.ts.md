# `backend/src/common/guards/auth.guard.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/guards/auth.guard.ts`](../../../../../../../backend/src/common/guards/auth.guard.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ยามตรวจการล็อกอิน: token ถูกต้องไหม บัญชียังใช้งานได้ไหม — ยังไม่ได้ทำ (ตอนนี้ปล่อยผ่านทุกคำขอ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้าย @Injectable และชนิดข้อมูลของยาม

**บรรทัด 12**

```ts
/** ตรวจ token ว่าล็อกอินแล้วและบัญชียังไม่ถูกระงับ */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class AuthGuard implements CanActivate {
```

ประกาศ class AuthGuard (เป็นยาม = implements CanActivate)

**บรรทัด 15**

```ts
  canActivate(context: ExecutionContext): boolean {
```

ฟังก์ชัน canActivate — ตัดสินว่าให้ผ่านไหม

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17**

```ts
    void context;
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 18**

```ts
    return true;
```

ตอนนี้ปล่อยผ่านเสมอ

**บรรทัด 19–20**

```ts
  }
}
```

ปิดฟังก์ชันและปิด class
