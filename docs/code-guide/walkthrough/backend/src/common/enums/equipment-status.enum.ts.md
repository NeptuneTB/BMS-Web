# `backend/src/common/enums/equipment-status.enum.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/enums/equipment-status.enum.ts`](../../../../../../../backend/src/common/enums/equipment-status.enum.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

สถานะอุปกรณ์

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** สถานะอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 11**

```ts
export enum EquipmentStatus {
```

เริ่มรายการ

**บรรทัด 12**

```ts
  Active = 'ACTIVE',
```

Active — ใช้งาน

**บรรทัด 13**

```ts
  Inactive = 'INACTIVE',
```

Inactive — ไม่ใช้งาน

**บรรทัด 14**

```ts
  UnderMaintenance = 'UNDER_MAINTENANCE',
```

UnderMaintenance — อยู่ระหว่างซ่อม

**บรรทัด 15**

```ts
  Retired = 'RETIRED',
```

Retired — ปลดระวาง

**บรรทัด 16**

```ts
}
```

ปิดรายการ
