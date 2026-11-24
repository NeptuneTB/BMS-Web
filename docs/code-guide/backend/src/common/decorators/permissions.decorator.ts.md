# `backend/src/common/decorators/permissions.decorator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/permissions.decorator.ts`](../../../../../../backend/src/common/decorators/permissions.decorator.ts)

## ไฟล์นี้ทำอะไร

ป้าย @RequirePermissions(...) บอกว่า endpoint ต้องมีสิทธิ์อะไร — permissions.guard จะอ่านป้ายนี้

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { SetMetadata } from '@nestjs/common';
```

ดึงตัวแปะข้อมูล

**บรรทัด 3**

```ts
export const PERMISSIONS_KEY = 'permissions';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 4**

```ts
/** กำหนด permission ที่ต้องมี เช่น @RequirePermissions('equipment:write') */
```

คอมเมนต์ พร้อมตัวอย่าง

**บรรทัด 5**

```ts
export const RequirePermissions = (...permissions: string[]) => SetMetadata(PERMISSIONS_KEY, permissions);
```

สร้างป้าย: รับชื่อสิทธิ์ได้หลายตัว แล้วแปะไว้
