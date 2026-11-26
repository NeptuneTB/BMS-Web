# `frontend/src/schemas/equipment.schema.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/schemas/`](README.md) · ไฟล์จริง: [`frontend/src/schemas/equipment.schema.ts`](../../../../../frontend/src/schemas/equipment.schema.ts) · 17 บรรทัด

## ไฟล์นี้ทำอะไร

กฎตรวจช่อง Model / S/N / ตำแหน่ง ก่อนบันทึก (Zod)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`packages/shared/src/index.ts`](../../../packages/shared/src/index.ts.md) — `L`, `SN_RE`

**ใช้ไลบรารีภายนอก:** `zod`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/sections/RequestSection.tsx`](../components/detail/sections/RequestSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `optionalText`

ฟังก์ชัน · [บรรทัด 5](../../../../../frontend/src/schemas/equipment.schema.ts#L5)

```ts
const optionalText = (label: string, max: number) =>
```

ข้อความไม่บังคับ: ตัดช่องว่างหัวท้าย ยอมให้เว้นว่าง และจำกัดความยาว

### `equipmentDetailSchema`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 8](../../../../../frontend/src/schemas/equipment.schema.ts#L8)

```ts
export const equipmentDetailSchema = z.object({
```

### `EquipmentDetailValues`

ชนิดข้อมูล (type) · export · [บรรทัด 15](../../../../../frontend/src/schemas/equipment.schema.ts#L15)

```ts
export type EquipmentDetailValues = z.output<typeof equipmentDetailSchema>
```

ค่าหลังตรวจผ่าน (ตัดช่องว่างหัวท้ายแล้ว)
