# `backend/src/modules/equipment/entities/equipment.entity.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/entities/equipment.entity.ts`](../../../../../../../backend/src/modules/equipment/entities/equipment.entity.ts) · 3 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลอุปกรณ์ (นำมาจาก @bms/shared)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `Equipment`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment.repository.ts.md)
- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../inspection-occurrences/entities/record.entity.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `Equipment`

ส่งต่อ (re-export) · export · [บรรทัด 2](../../../../../../../backend/src/modules/equipment/entities/equipment.entity.ts#L2)

```ts
export type { Device as Equipment } from '@bms/shared';
```

อุปกรณ์ 1 ตัว — ชนิดข้อมูลกลางอยู่ที่ @bms/shared (ใช้ร่วมกับหน้าเว็บ)
