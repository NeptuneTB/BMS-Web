# `backend/src/common/validators/file-type.validator.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/validators/`](README.md) · ไฟล์จริง: [`backend/src/common/validators/file-type.validator.ts`](../../../../../../backend/src/common/validators/file-type.validator.ts)

## ไฟล์นี้ทำอะไร

ตัวตรวจชนิดไฟล์ที่อนุญาต — ยังไม่ได้ทำ

## เชื่อมกับไฟล์อื่น

ไม่มีไฟล์โค้ดอื่นเชื่อมกับไฟล์นี้ (เป็นโครงที่รอทำ เป็นจุดเริ่มต้นของโปรแกรม หรือเป็นไฟล์ค่าตั้ง)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
/** นามสกุลอยู่ใน allowlist (JPG/PNG/WEBP/PDF/DOCX/XLSX/CSV) */
```

คอมเมนต์: นามสกุลที่อนุญาต (JPG PNG WEBP PDF DOCX XLSX CSV)

**บรรทัด 2–4**

```ts
export function isAllowedExtension(fileName: string) {
  // TODO
}
```

isAllowedExtension — นามสกุลอยู่ในรายการไหม (ยังไม่ได้ทำ)

**บรรทัด 6**

```ts
/** MIME อยู่ใน allowlist */
```

คอมเมนต์

**บรรทัด 7–9**

```ts
export function isAllowedMime(mime: string) {
  // TODO
}
```

isAllowedMime — ชนิดไฟล์อยู่ในรายการไหม (ยังไม่ได้ทำ)

**บรรทัด 11**

```ts
/** ตรวจ magic bytes ตรงกับชนิดไฟล์ */
```

คอมเมนต์: ตรวจไบต์แรก ๆ ของไฟล์ (magic bytes) ว่าตรงกับชนิดที่อ้าง — กันไฟล์อันตรายที่แอบเปลี่ยนนามสกุล

**บรรทัด 12–14**

```ts
export function matchesFileSignature(buffer: Buffer, mime: string) {
  // TODO
}
```

matchesFileSignature (ยังไม่ได้ทำ)
