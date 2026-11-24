# `backend/src/common/guards/permissions.guard.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/permissions.guard.ts`](../../../../../../backend/src/common/guards/permissions.guard.ts)

## ไฟล์นี้ทำอะไร

ยามตรวจสิทธิ์ตามป้าย @RequirePermissions() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูลของยาม

**บรรทัด 3**

```ts
/** ตรวจ permission ตาม @RequirePermissions() */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class PermissionsGuard implements CanActivate {
```

ประกาศ class PermissionsGuard

**บรรทัด 6**

```ts
  canActivate(context: ExecutionContext): boolean {
```

ฟังก์ชันตัดสิน

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8**

```ts
    return true;
```

ปล่อยผ่านเสมอ

**บรรทัด 9–10**

```ts
  }
}
```

ปิด
