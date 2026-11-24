# `backend/src/common/decorators/current-user.decorator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/decorators/`](README.md) · ไฟล์จริง: [`backend/src/common/decorators/current-user.decorator.ts`](../../../../../../backend/src/common/decorators/current-user.decorator.ts)

## ไฟล์นี้ทำอะไร

ป้าย @CurrentUser() ใส่ในพารามิเตอร์ของ controller เพื่อหยิบ "ผู้ใช้ที่ส่งคำขอนี้" — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
```

ดึงตัวสร้างป้ายสำหรับพารามิเตอร์

**บรรทัด 3**

```ts
/** ดึงบัญชีที่ล็อกอินอยู่จาก request */
```

คอมเมนต์

**บรรทัด 4**

```ts
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
```

สร้างป้าย CurrentUser

**บรรทัด 5**

```ts
  // TODO
```

ยังไม่ได้ทำ

**บรรทัด 6**

```ts
  void ctx;
```

แตะค่าไว้กันเครื่องมือตรวจโค้ดเตือน

**บรรทัด 7**

```ts
});
```

ปิด
