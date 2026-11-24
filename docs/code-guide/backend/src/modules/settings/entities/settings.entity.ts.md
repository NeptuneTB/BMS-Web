# `backend/src/modules/settings/entities/settings.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/settings/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/settings/entities/settings.entity.ts`](../../../../../../../backend/src/modules/settings/entities/settings.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "ค่าตั้งระบบ" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ค่าตั้งระบบ */
```

คอมเมนต์: ค่าตั้งระบบ

**บรรทัด 2**

```ts
export interface SettingsEntity {
```

เริ่มประกาศ รูปร่างข้อมูล SettingsEntity (รูปร่างข้อมูล) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  key: string;
```

key — ชื่อค่าตั้ง (ข้อความ)

**บรรทัด 5**

```ts
  value: unknown;
```

value — ค่า (ข้อมูลใดก็ได้)

**บรรทัด 6**

```ts
  updatedBy: string;
```

updatedBy — ช่อง updatedBy (ข้อความ)

**บรรทัด 7**

```ts
  updatedAt: Date;
```

updatedAt — เวลาที่แก้ไขล่าสุด (วันเวลา)

**บรรทัด 8**

```ts
}
```

ปิด class / รูปร่างข้อมูล
