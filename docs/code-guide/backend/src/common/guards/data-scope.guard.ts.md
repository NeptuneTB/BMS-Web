# `backend/src/common/guards/data-scope.guard.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/guards/`](README.md) · ไฟล์จริง: [`backend/src/common/guards/data-scope.guard.ts`](../../../../../../backend/src/common/guards/data-scope.guard.ts)

## ไฟล์นี้ทำอะไร

ยามตรวจขอบเขตข้อมูล: กันไม่ให้ดู/แก้ข้อมูลที่ไม่ใช่ของตัวเองด้วยการเดารหัส (IDOR) — ยังไม่ได้ทำ (ปล่อยผ่าน)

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
/** ตรวจขอบเขตข้อมูล (Team / Assigned work — ระบบใช้องค์กรเดียว ไม่มี Site/Building) กัน IDOR */
```

คอมเมนต์: ระบบใช้องค์กรเดียว ขอบเขตจึงดูแค่ทีมและงานที่ได้รับมอบหมาย

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class DataScopeGuard implements CanActivate {
```

ประกาศ class DataScopeGuard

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
