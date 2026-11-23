# `backend/src/common/guards/data-scope.guard.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/guards/data-scope.guard.ts`](../../../../../../../backend/src/common/guards/data-scope.guard.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเองด้วยการเดารหัส (IDOR) — ยังไม่ได้ทำ (ปล่อยผ่าน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของยาม

**บรรทัด 12**

```ts
/** ตรวจขอบเขตข้อมูล (Team / Assigned work — ระบบใช้องค์กรเดียว ไม่มี Site/Building) กัน IDOR */
```

คอมเมนต์: ระบบใช้องค์กรเดียว ขอบเขตจึงดูแค่ทีมและงานที่ได้รับมอบหมาย

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class DataScopeGuard implements CanActivate {
```

ประกาศ class DataScopeGuard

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
