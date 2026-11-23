# `backend/src/integrations/file-storage/storage-key.util.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/integrations/file-storage/storage-key.util.ts`](../../../../../../../backend/src/integrations/file-storage/storage-key.util.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวช่วยสร้างชื่อเก็บไฟล์และลายนิ้วมือไฟล์ — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** สร้าง storage key ฝั่ง server (ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น path) */
```

คอมเมนต์: ระบบตั้งชื่อเก็บเอง ไม่ใช้ชื่อไฟล์ที่ผู้ใช้ส่งมาเป็นที่อยู่ (กันชื่อซ้ำและกันการโจมตี)

**บรรทัด 11–13**

```ts
export function buildStorageKey(domain: string, ownerId: string, originalName: string) {
  // TODO
}
```

buildStorageKey — สร้างชื่อเก็บจากหมวดข้อมูล เจ้าของ และชื่อเดิม (ยังไม่ได้ทำ)

**บรรทัด 15**

```ts
/** คำนวณ checksum */
```

คอมเมนต์

**บรรทัด 16–18**

```ts
export function sha256(buffer: Buffer) {
  // TODO
}
```

sha256 — คำนวณลายนิ้วมือไฟล์ (ยังไม่ได้ทำ)
