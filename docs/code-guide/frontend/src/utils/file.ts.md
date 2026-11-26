# `frontend/src/utils/file.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/file.ts`](../../../../../frontend/src/utils/file.ts) · 64 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวช่วยไฟล์: แสดงขนาด, นามสกุล, ดาวน์โหลด, แปลงเป็น data URL, ย่อรูปก่อนอัปโหลด

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/api/attachments.api.ts`](../api/attachments.api.ts.md)
- [`frontend/src/components/detail/AttachmentsSection.tsx`](../components/detail/AttachmentsSection.tsx.md)
- [`frontend/src/components/detail/MoreMenu.tsx`](../components/detail/MoreMenu.tsx.md)
- [`frontend/src/components/detail/report/DocCard.tsx`](../components/detail/report/DocCard.tsx.md)
- [`frontend/src/components/detail/report/ImageCard.tsx`](../components/detail/report/ImageCard.tsx.md)
- [`frontend/src/mocks/handlers.ts`](../mocks/handlers.ts.md)
- [`frontend/src/pages/my-account/EditProfileForm.tsx`](../pages/my-account/EditProfileForm.tsx.md)
- [`frontend/src/pages/reports/index.tsx`](../pages/reports/index.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `fmtSize`

ฟังก์ชัน · export · [บรรทัด 2](../../../../../frontend/src/utils/file.ts#L2)

```ts
export function fmtSize(bytes: number)
```

แสดงขนาดไฟล์ (KB / MB)

### `extOf`

ฟังก์ชัน · export · [บรรทัด 9](../../../../../frontend/src/utils/file.ts#L9)

```ts
export function extOf(name: string)
```

นามสกุลไฟล์ (ตัวพิมพ์ใหญ่)

### `downloadBlob`

ฟังก์ชัน · export · [บรรทัด 15](../../../../../frontend/src/utils/file.ts#L15)

```ts
export function downloadBlob(blob: Blob, name: string)
```

ดาวน์โหลด blob เป็นไฟล์

### `blobToDataUrl`

ฟังก์ชัน · export · [บรรทัด 27](../../../../../frontend/src/utils/file.ts#L27)

```ts
export function blobToDataUrl(blob: Blob)
```

แปลง blob เป็น data URL

### `downscaleImage`

ฟังก์ชัน · export · [บรรทัด 37](../../../../../frontend/src/utils/file.ts#L37)

```ts
export function downscaleImage(file: File, maxSize = 1400, quality = 0.82)
```

ย่อรูปให้ด้านยาวไม่เกิน maxSize พิกเซลก่อนอัปโหลด
