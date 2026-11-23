# `backend/src/common/decorators/public.decorator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/decorators/public.decorator.ts`](../../../../../../../backend/src/common/decorators/public.decorator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้าย @Public() ติดเหนือ endpoint ที่ไม่ต้องล็อกอิน (เช่น หน้า login, ตรวจสุขภาพระบบ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึงตัวแปะข้อมูล

**บรรทัด 12**

```ts
export const IS_PUBLIC_KEY = 'isPublic';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 13**

```ts
/** endpoint ที่ไม่ต้องล็อกอิน (เช่น health check) */
```

คอมเมนต์

**บรรทัด 14**

```ts
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
```

สร้างป้าย: แปะค่า "เป็นสาธารณะ = จริง"
