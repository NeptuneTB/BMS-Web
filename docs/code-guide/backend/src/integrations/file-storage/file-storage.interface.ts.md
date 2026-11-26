# `backend/src/integrations/file-storage/file-storage.interface.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/integrations/file-storage/`](README.md) · ไฟล์จริง: [`backend/src/integrations/file-storage/file-storage.interface.ts`](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts) · 29 บรรทัด

## ไฟล์นี้ทำอะไร

ข้อตกลงกลางของที่เก็บไฟล์ (เขียน / อ่าน / ลบ / มีไฟล์ไหม) — โมดูลอื่นเรียกผ่านตัวนี้ เปลี่ยนที่เก็บได้โดยไม่ต้องแก้โมดูลอื่น

## เชื่อมกับไฟล์อื่น

**ใช้ไลบรารีภายนอก:** `node:stream`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/integrations/file-storage/file-storage.module.ts`](file-storage.module.ts.md)
- [`backend/src/integrations/file-storage/nfs-storage.service.ts`](nfs-storage.service.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](../../modules/attachments/attachments.service.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../../modules/inspection-occurrences/records.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `PutObjectInput`

ชนิดข้อมูล (type) · export · [บรรทัด 3](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L3)

```ts
export interface PutObjectInput {
```

### `GetObjectInput`

ชนิดข้อมูล (type) · export · [บรรทัด 8](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L8)

```ts
export interface GetObjectInput {
```

### `DeleteObjectInput`

ชนิดข้อมูล (type) · export · [บรรทัด 11](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L11)

```ts
export interface DeleteObjectInput {
```

### `StoredObject`

ชนิดข้อมูล (type) · export · [บรรทัด 14](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L14)

```ts
export interface StoredObject {
```

### `FileStorageService`

ชนิดข้อมูล (type) · export · [บรรทัด 21](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L21)

```ts
export interface FileStorageService {
```

ไม่ผูก Business Logic กับ NAS / NFS / S3 โดยตรง

### `FILE_STORAGE`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 28](../../../../../../backend/src/integrations/file-storage/file-storage.interface.ts#L28)

```ts
export const FILE_STORAGE = Symbol('FILE_STORAGE');
```
