# `backend/src/common/guards/auth.guard.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/auth.guard.ts`](../../../../../../backend/src/common/guards/auth.guard.ts)

## ไฟล์นี้ทำอะไร

ยามตรวจการล็อกอิน: token ถูกต้องไหม บัญชียังใช้งานได้ไหม — ยังไม่ได้ทำ (ตอนนี้ปล่อยผ่านทุกคำขอ)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
```

ดึงป้าย @Injectable และชนิดข้อมูลของยาม

**บรรทัด 3**

```ts
/** ตรวจ token ว่าล็อกอินแล้วและบัญชียังไม่ถูกระงับ */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class AuthGuard implements CanActivate {
```

ประกาศ class AuthGuard (เป็นยาม = implements CanActivate)

**บรรทัด 6**

```ts
  canActivate(context: ExecutionContext): boolean {
```

ฟังก์ชัน canActivate — ตัดสินว่าให้ผ่านไหม

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8**

```ts
    void context;
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 9**

```ts
    return true;
```

ตอนนี้ปล่อยผ่านเสมอ

**บรรทัด 10–11**

```ts
  }
}
```

ปิดฟังก์ชันและปิด class
