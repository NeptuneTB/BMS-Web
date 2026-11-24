# `backend/src/modules/settings/dto/query-settings.dto.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/settings/dto/`](README.md) · ไฟล์จริง: [`backend/src/modules/settings/dto/query-settings.dto.ts`](../../../../../../../backend/src/modules/settings/dto/query-settings.dto.ts)

## ไฟล์นี้ทำอะไร

แบบฟอร์มข้อมูล (DTO) ของ "ค่าตั้งระบบ" — กำหนดว่าข้อมูลที่หน้าเว็บส่งเข้ามาต้องมีช่องอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์นี้ดึงไฟล์เหล่านี้มาใช้**

- [`backend/src/common/dto/pagination.dto.ts`](../../../common/dto/pagination.dto.ts.md)

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/settings/settings.controller.ts`](../settings.controller.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { PaginationDto } from '../../../common/dto/pagination.dto.ts';
```

ดึง PaginationDto (แบบฟอร์มข้อมูล) มาใช้ — จากไฟล์ pagination.dto.ts

**บรรทัด 3**

```ts
/** ตัวกรองรายการ ค่าตั้งระบบ */
```

คอมเมนต์: ตัวกรองรายการ ค่าตั้งระบบ

**บรรทัด 4**

```ts
export class QuerySettingsDto extends PaginationDto {
```

เริ่มประกาศ class QuerySettingsDto (แบบฟอร์มข้อมูล) (ต่อยอดจาก PaginationDto — ได้ช่องแบ่งหน้า/ค้นหาทั้งหมดมาด้วย) และส่งออกให้ไฟล์อื่นใช้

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
