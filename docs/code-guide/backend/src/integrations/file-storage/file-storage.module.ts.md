# `backend/src/integrations/file-storage/file-storage.module.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.module.ts`](../../../../../../backend/src/integrations/file-storage/file-storage.module.ts) · 26 บรรทัด

## ไฟล์นี้ทำอะไร

โมดูลที่เก็บไฟล์: เลือกใช้ NAS (NfsStorageService) แล้วให้โมดูลอื่นใช้ผ่าน FILE_STORAGE

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/storage.config.ts`](../../config/storage.config.ts.md) — `storageConfig`
- [`backend/src/integrations/file-storage/file-storage.interface.ts`](file-storage.interface.ts.md) — `FILE_STORAGE`
- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](nfs-storage.service.ts.md) — `NfsStorageService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/app.module.ts`](../../app.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `FileStorageModule`

Module (ทะเบียนโมดูล) · export · [บรรทัด 7](../../../../../../backend/src/integrations/file-storage/file-storage.module.ts#L7)

```ts
export class FileStorageModule {}
```

ที่เก็บไฟล์: ใช้ NAS ผ่าน NFS (ADR-0004) — inject ด้วย @Inject(FILE_STORAGE)
