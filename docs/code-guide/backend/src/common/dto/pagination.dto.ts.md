# `backend/src/common/dto/pagination.dto.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/dto/`](README.md) · ไฟล์จริง: [`backend/src/common/dto/pagination.dto.ts`](../../../../../../backend/src/common/dto/pagination.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มการขอรายการแบบแบ่งหน้า และรูปแบบคำตอบ (ตรงกับ types/api.ts ฝั่งหน้าเว็บ)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/audit-logs/dto/query-audit-logs.dto.ts`](../../modules/audit-logs/dto/query-audit-logs.dto.ts.md)
- [`backend/src/modules/equipment-catalog/dto/query-equipment-catalog.dto.ts`](../../modules/equipment-catalog/dto/query-equipment-catalog.dto.ts.md)
- [`backend/src/modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts`](../../modules/inspection-occurrences/dto/query-inspection-occurrences.dto.ts.md)
- [`backend/src/modules/inspection-templates/dto/query-inspection-templates.dto.ts`](../../modules/inspection-templates/dto/query-inspection-templates.dto.ts.md)
- [`backend/src/modules/maintenance-plans/dto/query-maintenance-plans.dto.ts`](../../modules/maintenance-plans/dto/query-maintenance-plans.dto.ts.md)
- [`backend/src/modules/reports/reports.controller.ts`](../../modules/reports/reports.controller.ts.md)
- [`backend/src/modules/roles-permissions/dto/query-roles-permissions.dto.ts`](../../modules/roles-permissions/dto/query-roles-permissions.dto.ts.md)
- [`backend/src/modules/settings/dto/query-settings.dto.ts`](../../modules/settings/dto/query-settings.dto.ts.md)
- [`backend/src/modules/work-orders/dto/query-work-orders.dto.ts`](../../modules/work-orders/dto/query-work-orders.dto.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** query มาตรฐานสำหรับรายการ */
```

คอมเมนต์

**บรรทัด 2**

```ts
export class PaginationDto {
```

เริ่มแบบฟอร์ม PaginationDto

**บรรทัด 3**

```ts
  page?: number;
```

หน้าที่

**บรรทัด 4**

```ts
  pageSize?: number;
```

จำนวนต่อหน้า

**บรรทัด 5**

```ts
  sort?: string;
```

เรียงตามช่องไหน

**บรรทัด 6**

```ts
  order?: 'asc' | 'desc';
```

น้อยไปมาก / มากไปน้อย

**บรรทัด 7**

```ts
  q?: string;
```

คำค้นหา

**บรรทัด 8**

```ts
}
```

ปิดแบบฟอร์ม

**บรรทัด 10**

```ts
/** response มาตรฐานสำหรับรายการ */
```

คอมเมนต์

**บรรทัด 11–14**

```ts
export interface Paginated<T> {
  data: T[];
  meta: { page: number; pageSize: number; total: number };
}
```

รูปแบบคำตอบ: data (รายการ) และ meta (หน้าที่ จำนวนต่อหน้า ทั้งหมดกี่รายการ)
