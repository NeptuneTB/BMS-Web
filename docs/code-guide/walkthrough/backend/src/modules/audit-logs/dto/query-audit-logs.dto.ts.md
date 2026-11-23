# `backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts`](../../../../../../../../backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

แบบฟอร์มข้อมูล (DTO) ของ "บันทึกการใช้งาน" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (14 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 15**

```ts
import { PaginationDto } from '../../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 17**

```ts
/** ตัวกรองรายการ Audit Log */
```

คอมเมนต์: ตัวกรองรายการ Audit Log

**บรรทัด 18**

```ts
export class QueryAuditLogsDto extends PaginationDto {
```

เริ่มประกาศ class QueryAuditLogsDto (แบบฟอร์มข้อมูล) (ต่อยอดจาก PaginationDto — ได้ช่องแบ่งหน้า/ค้นหาทั้งหมดมาด้วย) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 19**

```ts
  // TODO
```

ป้ายบอกว่ายังไม่ได้ทำ (TODO)

**บรรทัด 20**

```ts
}
```

ปิด class / รูปร่างข้อมูล
