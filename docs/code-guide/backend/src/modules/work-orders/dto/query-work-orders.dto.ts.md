# `backend/src/modules/work-orders/dto/query-work-orders.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/work-orders/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/work-orders/dto/query-work-orders.dto.ts`](../../../../../../../backend/src/modules/work-orders/dto/query-work-orders.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "งานซ่อม (Work Order)" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/dto/pagination.dto.ts`](../../../common/dto/pagination.dto.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/work-orders/work-orders.controller.ts`](../work-orders.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { PaginationDto } from '../../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 3**

```ts
/** ตัวกรองรายการ Work Order */
```

คอมเมนต์: ตัวกรองรายการ Work Order

**บรรทัด 4**

```ts
export class QueryWorkOrdersDto extends PaginationDto {
```

เริ่มประกาศ class QueryWorkOrdersDto (แบบฟอร์มข้อมูล) (ต่อยอดจาก PaginationDto — ได้ช่องแบ่งหน้า/ค้นหาทั้งหมดมาด้วย) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 5**

```ts
  // TODO
```

ป้ายบอกว่ายังไม่ได้ทำ (TODO)

**บรรทัด 6**

```ts
}
```

ปิด class / รูปร่างข้อมูล
