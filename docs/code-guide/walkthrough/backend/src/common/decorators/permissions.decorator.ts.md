# `backend/src/common/decorators/permissions.decorator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/decorators/permissions.decorator.ts`](../../../../../../../backend/src/common/decorators/permissions.decorator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้าย @RequirePermissions(...) บอกว่า endpoint ต้องมีสิทธิ์อะไร — permissions.guard จะอ่านป้ายนี้

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึงตัวแปะข้อมูล

**บรรทัด 12**

```ts
export const PERMISSIONS_KEY = 'permissions';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 13**

```ts
/** กำหนด permission ที่ต้องมี เช่น @RequirePermissions('equipment:write') */
```

คอมเมนต์ พร้อมตัวอย่าง

**บรรทัด 14**

```ts
export const RequirePermissions = (...permissions: string[]) => SetMetadata(PERMISSIONS_KEY, permissions);
```

สร้างป้าย: รับชื่อสิทธิ์ได้หลายตัว แล้วแปะไว้
