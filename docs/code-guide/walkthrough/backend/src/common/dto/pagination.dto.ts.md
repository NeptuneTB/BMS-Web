# `backend/src/common/dto/pagination.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/dto/pagination.dto.ts`](../../../../../../../backend/src/common/dto/pagination.dto.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

แบบฟอร์มการขอรายการแบบแบ่งหน้า และรูปแบบคำตอบ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (18 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 19**

```ts
/** query มาตรฐานสำหรับรายการ */
```

คอมเมนต์

**บรรทัด 20**

```ts
export class PaginationDto {
```

เริ่มแบบฟอร์ม PaginationDto

**บรรทัด 21**

```ts
  page?: number;
```

หน้าที่

**บรรทัด 22**

```ts
  pageSize?: number;
```

จำนวนต่อหน้า

**บรรทัด 23**

```ts
  sort?: string;
```

เรียงตามช่องไหน

**บรรทัด 24**

```ts
  order?: 'asc' | 'desc';
```

น้อยไปมาก / มากไปน้อย

**บรรทัด 25**

```ts
  q?: string;
```

คำค้นหา

**บรรทัด 26**

```ts
}
```

ปิดแบบฟอร์ม

**บรรทัด 28**

```ts
/** response มาตรฐานสำหรับรายการ */
```

คอมเมนต์

**บรรทัด 29–32**

```ts
export interface Paginated<T> {
  data: T[];
  meta: { page: number; pageSize: number; total: number };
}
```

รูปแบบคำตอบ: data (รายการ) และ meta (หน้าที่ จำนวนต่อหน้า ทั้งหมดกี่รายการ)
