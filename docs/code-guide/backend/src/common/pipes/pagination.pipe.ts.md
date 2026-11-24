# `backend/src/common/pipes/pagination.pipe.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/pipes/`](README.md) · ไฟล์จริง: [`backend/src/common/pipes/pagination.pipe.ts`](../../../../../../backend/src/common/pipes/pagination.pipe.ts)

## ไฟล์นี้ทำอะไร

ด่านแปลงค่าแบ่งหน้า (หน้าที่ / จำนวนต่อหน้า / การเรียง) ให้เป็นค่ามาตรฐาน — ยังไม่ได้ทำ (ปล่อยผ่าน)

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 3**

```ts
/** แปลง query page / pageSize / sort เป็นค่ามาตรฐาน */
```

คอมเมนต์

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 5**

```ts
export class PaginationPipe implements PipeTransform {
```

ประกาศ class PaginationPipe

**บรรทัด 6**

```ts
  transform(value: unknown, metadata: ArgumentMetadata) {
```

ฟังก์ชัน transform

**บรรทัด 7**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 8**

```ts
    return value;
```

ส่งค่าเดิมต่อไป

**บรรทัด 9–10**

```ts
  }
}
```

ปิด
