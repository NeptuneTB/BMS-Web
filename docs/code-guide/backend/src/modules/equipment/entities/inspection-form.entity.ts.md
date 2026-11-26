# `backend/src/modules/equipment/entities/inspection-form.entity.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/equipment/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/equipment/entities/inspection-form.entity.ts`](../../../../../../../backend/src/modules/equipment/entities/inspection-form.entity.ts) · 3 บรรทัด

## ไฟล์นี้ทำอะไร

ชนิดข้อมูลหัวข้อในฟอร์มตรวจไฟฟ้า (นำมาจาก @bms/shared)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `InspectionField`, `InspectionFieldKind`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `InspectionField, InspectionFieldKind`

ส่งต่อ (re-export) · export · [บรรทัด 2](../../../../../../../backend/src/modules/equipment/entities/inspection-form.entity.ts#L2)

```ts
export type { InspectionField, InspectionFieldKind } from '@bms/shared';
```

หัวข้อแบบฟอร์มตรวจไฟฟ้า — ชนิดข้อมูลกลางอยู่ที่ @bms/shared (ใช้ร่วมกับหน้าเว็บ)
