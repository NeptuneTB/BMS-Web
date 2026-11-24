# `backend/src/common/decorators/audit.decorator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/audit.decorator.ts`](../../../../../../backend/src/common/decorators/audit.decorator.ts)

## ไฟล์นี้ทำอะไร

ป้าย @Audit(การกระทำ, ชนิดข้อมูล) ติดเหนือ endpoint ที่ต้องบันทึกลง audit log (ใครทำอะไรเมื่อไร)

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
export const AUDIT_KEY = 'audit';
```

ชื่อช่องที่เก็บข้อมูล

**บรรทัด 4**

```ts
/** ระบุ action / entity สำหรับ AuditLogInterceptor เช่น @Audit('UPDATE', 'equipment') */
```

คอมเมนต์ พร้อมตัวอย่าง @Audit('UPDATE', 'equipment')

**บรรทัด 5**

```ts
export const Audit = (action: string, entityType: string) => SetMetadata(AUDIT_KEY, { action, entityType });
```

สร้างป้าย: แปะการกระทำและชนิดข้อมูลไว้
