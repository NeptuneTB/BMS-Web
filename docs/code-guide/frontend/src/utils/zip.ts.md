# `frontend/src/utils/zip.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `frontend/src/utils/`](README.md) · ไฟล์จริง: [`frontend/src/utils/zip.ts`](../../../../../frontend/src/utils/zip.ts) · 71 บรรทัด

## ไฟล์นี้ทำอะไร

สร้างไฟล์ .zip ในเบราว์เซอร์ (ใช้กับปุ่ม Download all)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`frontend/src/components/detail/AttachmentsSection.tsx`](../components/detail/AttachmentsSection.tsx.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `crc32`

ฟังก์ชัน · export · [บรรทัด 12](../../../../../frontend/src/utils/zip.ts#L12)

```ts
export function crc32(data: Uint8Array)
```

คำนวณ CRC32

### `makeZip`

ฟังก์ชัน · export · [บรรทัด 19](../../../../../frontend/src/utils/zip.ts#L19)

```ts
export function makeZip(files: { name: string; data: Uint8Array }[])
```

สร้างไฟล์ .zip (แบบไม่บีบอัด) ในเบราว์เซอร์ — ใช้กับปุ่ม Download all
