# `backend/src/common/pipes/parse-date-range.pipe.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/pipes/parse-date-range.pipe.ts`](../../../../../../../backend/src/common/pipes/parse-date-range.pipe.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ด่านแปลงช่วงวันที่ (from / to) เป็นเวลาสากล UTC — ยังไม่ได้ทำ (ปล่อยผ่าน)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
import { Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';
```

ดึงป้ายและชนิดข้อมูล

**บรรทัด 12**

```ts
/** แปลง from / to เป็นช่วงวันที่ (UTC) */
```

คอมเมนต์

**บรรทัด 13**

```ts
@Injectable()
```

ป้าย @Injectable

**บรรทัด 14**

```ts
export class ParseDateRangePipe implements PipeTransform {
```

ประกาศ class ParseDateRangePipe

**บรรทัด 15**

```ts
  transform(value: unknown, metadata: ArgumentMetadata) {
```

ฟังก์ชัน transform

**บรรทัด 16**

```ts
    // TODO
```

ยังไม่ได้ทำ

**บรรทัด 17**

```ts
    return value;
```

ส่งค่าเดิมต่อไป

**บรรทัด 18–19**

```ts
  }
}
```

ปิด
