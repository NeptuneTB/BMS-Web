# `backend/src/common/guards/roles.guard.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/roles.guard.ts`](../../../../../../backend/src/common/guards/roles.guard.ts)

## ไฟล์นี้ทำอะไร

ยามตรวจบทบาทตามป้าย @Roles() — ยังไม่ได้ทำ (ปล่อยผ่านทุกคำขอ)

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
/** ตรวจบทบาทตาม @Roles() */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class RolesGuard implements CanActivate {
```

ประกาศ class RolesGuard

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
    void context;
```

แตะค่าไว้

**บรรทัด 9**

```ts
    return true;
```

ปล่อยผ่านเสมอ

**บรรทัด 10–11**

```ts
  }
}
```

ปิด
