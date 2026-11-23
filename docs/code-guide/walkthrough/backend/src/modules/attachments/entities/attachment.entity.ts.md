# `backend/src/modules/attachments/entities/attachment.entity.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/attachments/entities/attachment.entity.ts`](../../../../../../../../backend/src/modules/attachments/entities/attachment.entity.ts) · [กลับหน้ารวม](../../../../../README.md)

## ภาพรวม

รูปร่างข้อมูลของ "ไฟล์แนบ (รูป/เอกสาร)" — บอกว่าข้อมูลหนึ่งรายการมีช่องอะไรบ้าง ชนิดอะไร

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (10 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 11**

```ts
/** ไฟล์แนบ (รูป / เอกสาร) ของรายการ */
```

คอมเมนต์: ไฟล์แนบ (รูป / เอกสาร) ของรายการ

**บรรทัด 12**

```ts
export interface Attachment {
```

เริ่มประกาศ รูปร่างข้อมูล Attachment และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 13**

```ts
  id: string;
```

id — รหัส (ข้อความ)

**บรรทัด 14**

```ts
  recordId: string;
```

recordId — รหัส Request (ข้อความ)

**บรรทัด 15**

```ts
  kind: 'image' | 'file';
```

kind — ชนิด (เลือกได้: 'image' | 'file')

**บรรทัด 16**

```ts
  name: string;
```

name — ชื่อ (ข้อความ)

**บรรทัด 17**

```ts
  mime: string;
```

mime — ชนิดไฟล์ (ข้อความ)

**บรรทัด 18**

```ts
  size: number;
```

size — ขนาดไฟล์ (ไบต์) (ตัวเลข)

**บรรทัด 19**

```ts
  path: string; // ตำแหน่งไฟล์ใน UPLOAD_DIR / storage
```

path — ช่อง path (ข้อความ) — ตำแหน่งไฟล์ใน UPLOAD_DIR / storage

**บรรทัด 20**

```ts
  uploadedBy: string;
```

uploadedBy — ผู้อัปโหลด (ข้อความ)

**บรรทัด 21**

```ts
  uploadedAt: number;
```

uploadedAt — ช่อง uploadedAt (ตัวเลข)

**บรรทัด 22**

```ts
}
```

ปิด class / รูปร่างข้อมูล
