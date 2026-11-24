# `backend/src/modules/attachments/entities/attachment.entity.ts`

> [หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/entities/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/entities/attachment.entity.ts`](../../../../../../../backend/src/modules/attachments/entities/attachment.entity.ts)

## ไฟล์นี้ทำอะไร

รูปร่างข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/inspection-occurrences/entities/record.entity.ts`](../../inspection-occurrences/entities/record.entity.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** ไฟล์แนบ (รูป / เอกสาร) ของรายการ */
```

คอมเมนต์: ไฟล์แนบ (รูป / เอกสาร) ของรายการ

**บรรทัด 2**

```ts
export interface Attachment {
```

เริ่มประกาศ รูปร่างข้อมูล Attachment และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 3**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 4**

```ts
  recordId: string;
```

recordId — รหัส Request (ข้อความ)

**บรรทัด 5**

```ts
  kind: 'image' | 'file';
```

kind — ชนิด (เลือกได้: 'image' | 'file')

**บรรทัด 6**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 7**

```ts
  mime: string;
```

mime — ชนิดไฟล์ (ข้อความ)

**บรรทัด 8**

```ts
  size: number;
```

size — ขนาดไฟล์ (ไบต์) (ตัวเลข)

**บรรทัด 9**

```ts
  path: string; // ตำแหน่งไฟล์ใน UPLOAD_DIR / storage
```

path — ช่อง path (ข้อความ) — ตำแหน่งไฟล์ใน UPLOAD_DIR / storage

**บรรทัด 10**

```ts
  uploadedBy: string;
```

uploadedBy — ผู้อัปโหลด (ข้อความ)

**บรรทัด 11**

```ts
  uploadedAt: number;
```

uploadedAt — ช่อง uploadedAt (ตัวเลข)

**บรรทัด 12**

```ts
}
```

ปิด class / รูปร่างข้อมูล
