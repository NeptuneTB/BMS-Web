# `backend/src/modules/roles-permissions/entities/roles-permissions.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/roles-permissions/entities/roles-permissions.entity.ts`](../../../../../../../../backend/src/modules/roles-permissions/entities/roles-permissions.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "บทบาทและสิทธิ์" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** Role */
```

คอมเมนต์: Role

**บรรทัด 11**

```ts
export interface RolesPermissionsEntity {
```

เริ่มประกาศ รูปร่างข้อมูล RolesPermissionsEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  code: string;
```

code — รหัสที่คนใช้เรียก (ข้อความ)

**บรรทัด 14**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 15**

```ts
  permissions: string[];
```

permissions — รายการสิทธิ์ (รายการข้อความ)

**บรรทัด 16**

```ts
  createdAt: Date;
```

createdAt — เวลาที่สร้าง (วันเวลา)

**บรรทัด 17**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 18**

```ts
}
```

ปิด class / รูปร่างข้อมูล
