# `backend/src/common/validators/file-type.validator.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/common/validators/file-type.validator.ts`](../../../../../../../backend/src/common/validators/file-type.validator.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวตรวจชนิดไฟล์ที่อนุญาต — ยังไม่ได้ทำ

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (9 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 10**

```ts
/** นามสกุลอยู่ใน allowlist (JPG/PNG/WEBP/PDF/DOCX/XLSX/CSV) */
```

คอมเมนต์: นามสกุลที่อนุญาต (JPG PNG WEBP PDF DOCX XLSX CSV)

**บรรทัด 11–13**

```ts
export function isAllowedExtension(fileName: string) {
  // TODO
}
```

isAllowedExtension — นามสกุลอยู่ในรายการไหม (ยังไม่ได้ทำ)

**บรรทัด 15**

```ts
/** MIME อยู่ใน allowlist */
```

คอมเมนต์

**บรรทัด 16–18**

```ts
export function isAllowedMime(mime: string) {
  // TODO
}
```

isAllowedMime — ชนิดไฟล์อยู่ในรายการไหม (ยังไม่ได้ทำ)

**บรรทัด 20**

```ts
/** ตรวจ magic bytes ตรงกับชนิดไฟล์ */
```

คอมเมนต์: ตรวจไบต์แรก ๆ ของไฟล์ (magic bytes) ว่าตรงกับชนิดที่อ้าง — กันไฟล์อันตรายที่แอบเปลี่ยนนามสกุล

**บรรทัด 21–23**

```ts
export function matchesFileSignature(buffer: Buffer, mime: string) {
  // TODO
}
```

matchesFileSignature (ยังไม่ได้ทำ)
