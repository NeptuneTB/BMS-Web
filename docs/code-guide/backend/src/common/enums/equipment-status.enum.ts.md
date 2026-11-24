# `backend/src/common/enums/equipment-status.enum.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/enums/`](README.md) · ไฟล์จริง: [`backend/src/common/enums/equipment-status.enum.ts`](../../../../../../backend/src/common/enums/equipment-status.enum.ts)

## ไฟล์นี้ทำอะไร

สถานะอุปกรณ์

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** สถานะอุปกรณ์ */
```

คอมเมนต์

**บรรทัด 2**

```ts
export enum EquipmentStatus {
```

เริ่มรายการ

**บรรทัด 3**

```ts
  Active = 'ACTIVE',
```

Active — ใช้งาน

**บรรทัด 4**

```ts
  Inactive = 'INACTIVE',
```

Inactive — ไม่ใช้งาน

**บรรทัด 5**

```ts
  UnderMaintenance = 'UNDER_MAINTENANCE',
```

UnderMaintenance — อยู่ระหว่างซ่อม

**บรรทัด 6**

```ts
  Retired = 'RETIRED',
```

Retired — ปลดระวาง

**บรรทัด 7**

```ts
}
```

ปิดรายการ
