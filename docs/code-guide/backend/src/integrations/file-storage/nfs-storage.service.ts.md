# `backend/src/integrations/file-storage/nfs-storage.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/nfs-storage.service.ts`](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts) · 75 บรรทัด

## ไฟล์นี้ทำอะไร

เขียน / อ่าน / ลบไฟล์ในโฟลเดอร์ NAS ที่ต่อเข้า Server (กัน path หลุดออกนอกโฟลเดอร์ และเขียนผ่านไฟล์ชั่วคราวก่อนเปลี่ยนชื่อ)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/storage.config.ts`](../../config/storage.config.ts.md) — `storageConfig`
- [`backend/src/integrations/file-storage/file-storage.interface.ts`](file-storage.interface.ts.md) — `DeleteObjectInput`, `FileStorageService`, `GetObjectInput`, `PutObjectInput`, `StoredObject`
- [`backend/src/integrations/file-storage/storage-key.util.ts`](storage-key.util.ts.md) — `sha256`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`, `node:fs`, `node:fs/promises`, `node:path`, `node:stream`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/integrations/file-storage/file-storage.module.ts`](file-storage.module.ts.md)
- [`backend/src/modules/health/health.service.ts`](../../modules/health/health.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `NfsStorageService`

Service / Provider · export · [บรรทัด 17](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L17)

```ts
export class NfsStorageService implements FileStorageService
```

เก็บไฟล์บน NAS ที่ mount เข้า Server ผ่าน NFS (ADR-0004) — FILE_STORAGE_ROOT = จุด mount

#### `NfsStorageService.putObject`

method · [บรรทัด 22](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L22)

```ts
async putObject(input: PutObjectInput): Promise<StoredObject>
```

เขียนไฟล์ (เขียนไฟล์ชั่วคราวก่อนแล้วเปลี่ยนชื่อ — ไม่มีไฟล์ครึ่ง ๆ ถ้าเขียนพลาด)

#### `NfsStorageService.getObject`

method · [บรรทัด 38](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L38)

```ts
async getObject(input: GetObjectInput): Promise<Readable>
```

อ่านไฟล์เป็น stream

#### `NfsStorageService.deleteObject`

method · [บรรทัด 45](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L45)

```ts
async deleteObject(input: DeleteObjectInput)
```

ลบไฟล์ (ไม่มีไฟล์อยู่แล้ว = ถือว่าสำเร็จ)

#### `NfsStorageService.exists`

method · [บรรทัด 50](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L50)

```ts
async exists(input: GetObjectInput)
```

มีไฟล์อยู่หรือไม่

#### `NfsStorageService.healthCheck`

method · [บรรทัด 60](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L60)

```ts
async healthCheck()
```

เขียน/อ่านได้ไหม (health check)

#### `NfsStorageService.resolveSafePath`

method · [บรรทัด 66](../../../../../../backend/src/integrations/file-storage/nfs-storage.service.ts#L66)

```ts
resolveSafePath(key: string)
```

แปลง key เป็น path จริงและกัน ../ (ห้ามออกนอก FILE_STORAGE_ROOT)
