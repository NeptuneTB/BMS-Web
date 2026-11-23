# `backend/src/modules/settings/entities/settings.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/settings/entities/settings.entity.ts`](../../../../../../../../backend/src/modules/settings/entities/settings.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "ค่าตั้งระบบ" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** ค่าตั้งระบบ */
```

คอมเมนต์: ค่าตั้งระบบ

**บรรทัด 11**

```ts
export interface SettingsEntity {
```

เริ่มประกาศ รูปร่างข้อมูล SettingsEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 12**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 13**

```ts
  key: string;
```

key — ชื่อค่าตั้ง (ข้อความ)

**บรรทัด 14**

```ts
  value: unknown;
```

value — ค่า (ข้อมูลใดก็ได้)

**บรรทัด 15**

```ts
  updatedBy: string;
```

updatedBy — ช่อง updatedBy (ข้อความ)

**บรรทัด 16**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 17**

```ts
}
```

ปิด class / รูปร่างข้อมูล
