# `backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`](../../../../../../../../backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "แผนบำรุงรักษา" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (13 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 14**

```ts
import { PaginationDto } from '../../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 16**

```ts
/** ตัวกรองรายการ แผนบำรุงรักษา */
```

คอมเมนต์: ตัวกรองรายการ แผนบำรุงรักษา

**บรรทัด 17**

```ts
export class QueryMaintenancePlansDto extends PaginationDto {
```

เริ่มประกาศ class QueryMaintenancePlansDto (แบบฟอร์มข้อมูล) (ต่อยอดจาก PaginationDto — ได้ช่องแบ่งหน้า/ค้นหาทั้งหมดมาด้วย) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  // TODO
```

ป้ายบอกว่ายังไม่ได้ทำ (TODO)

**บรรทัด 19**

```ts
}
```

ปิด class / รูปร่างข้อมูล
