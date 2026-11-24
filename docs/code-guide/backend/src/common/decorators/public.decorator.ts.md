# `backend/src/common/decorators/public.decorator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/public.decorator.ts`](../../../../../../backend/src/common/decorators/public.decorator.ts)

## ไฟล์นี้ทำอะไร

ป้าย @Public() ติดเหนือ endpoint ที่ไม่ต้องล็อกอิน (เช่น หน้า login, ตรวจสุขภาพระบบ)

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
export const IS_PUBLIC_KEY = 'isPublic';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 4**

```ts
/** endpoint ที่ไม่ต้องล็อกอิน (เช่น health check) */
```

คอมเมนต์

**บรรทัด 5**

```ts
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
```

สร้างป้าย: แปะค่า "เป็นสาธารณะ = จริง"
