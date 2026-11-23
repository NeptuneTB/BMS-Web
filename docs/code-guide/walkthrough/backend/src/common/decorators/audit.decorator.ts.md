# `backend/src/common/decorators/audit.decorator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/decorators/audit.decorator.ts`](../../../../../../../backend/src/common/decorators/audit.decorator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ป้าย @Audit(การกระทำ, ชนิดข้อมูล) ติดเหนือ endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึงตัวแปะข้อมูล

**บรรทัด 12**

```ts
export const AUDIT_KEY = 'audit';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 13**

```ts
/** ระบุ action / entity สำหรับ AuditLogInterceptor เช่น @Audit('UPDATE', 'equipment') */
```

คอมเมนต์ พร้อมตัวอย่าง @Audit('UPDATE', 'equipment')

**บรรทัด 14**

```ts
export const Audit = (action: string, entityType: string) => SetMetadata(AUDIT_KEY, { action, entityType });
```

สร้างป้าย: แปะการกระทำและชนิดข้อมูลไว้
