# `backend/src/config/storage.config.ts`

[หน้ารวม](../../../README.md) · [โฟลเดอร์ `backend/src/config/`](README.md) · ไฟล์จริง: [`backend/src/config/storage.config.ts`](../../../../../backend/src/config/storage.config.ts) · 9 บรรทัด

## ไฟล์นี้ทำอะไร

ค่าตั้งที่เก็บไฟล์แนบ: โฟลเดอร์บน NAS (FILE_STORAGE_ROOT)

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/config/index.ts`](index.ts.md)
- [`backend/src/integrations/file-storage/file-storage.module.ts`](../integrations/file-storage/file-storage.module.ts.md)
- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](../integrations/file-storage/nfs-storage.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `storageConfig`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 2](../../../../../backend/src/config/storage.config.ts#L2)

```ts
export const storageConfig = {
```

File Storage: nfs = NAS ที่ต่อกับ Server (ใช้ตัวนี้ — ADR-0004); s3 เผื่อไว้เท่านั้น ไม่ได้ใช้
