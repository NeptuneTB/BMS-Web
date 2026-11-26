# `backend/src/integrations/file-storage/storage-key.util.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/storage-key.util.ts`](../../../../../../backend/src/integrations/file-storage/storage-key.util.ts) · 13 บรรทัด

## ไฟล์นี้ทำอะไร

ตั้งชื่อไฟล์บน NAS ฝั่ง server (ไม่ใช้ชื่อไฟล์ของผู้ใช้เป็น path) และคำนวณ checksum SHA-256

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `node:crypto`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](nfs-storage.service.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](../../modules/attachments/attachments.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `buildStorageKey`

ฟังก์ชัน · export · [บรรทัด 4](../../../../../../backend/src/integrations/file-storage/storage-key.util.ts#L4)

```ts
export function buildStorageKey(domain: string, ownerId: string, ext: string)
```

สร้าง storage key ฝั่ง server (ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น path) เช่น requests/<id>/<uuid>.pdf

### `sha256`

ฟังก์ชัน · export · [บรรทัด 10](../../../../../../backend/src/integrations/file-storage/storage-key.util.ts#L10)

```ts
export function sha256(buffer: Buffer)
```

คำนวณ checksum SHA-256 (hex)
