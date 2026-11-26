# `backend/src/modules/attachments/attachments.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/attachments.service.ts`](../../../../../../backend/src/modules/attachments/attachments.service.ts) · 205 บรรทัด

## ไฟล์นี้ทำอะไร

กฎของไฟล์แนบ: ตรวจสิทธิ์ ตรวจชนิด/ขนาด/เนื้อไฟล์ จัดชื่อไฟล์ภาษาไทย เก็บไฟล์บน NAS แล้วบันทึกข้อมูล และลบทั้งสองที่

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `can`, `AuthUser`
- [`backend/src/common/validators/file-type.validator.ts`](../../common/validators/file-type.validator.ts.md) — `extOf`, `IMAGE_EXTENSIONS`, `matchesFileSignature`, `mimeForName`
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Attachment`, `AttachmentKind`
- [`backend/src/integrations/file-storage/file-storage.interface.ts`](../../integrations/file-storage/file-storage.interface.ts.md) — `FILE_STORAGE`, `FileStorageService`
- [`backend/src/integrations/file-storage/storage-key.util.ts`](../../integrations/file-storage/storage-key.util.ts.md) — `buildStorageKey`
- [`backend/src/modules/audit-logs/audit-logs.service.ts`](../audit-logs/audit-logs.service.ts.md) — `AuditLogsService`
- [`backend/src/modules/attachments/attachments.repository.ts`](attachments.repository.ts.md) — `AttachmentsRepository`, `AttachmentOwner`
- [`backend/src/modules/attachments/entities/attachment.entity.ts`](entities/attachment.entity.ts.md) — `AttachmentDto`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.controller.ts`](attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.module.ts`](attachments.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `UploadedFileLike`

ชนิดข้อมูล (type) · export · [บรรทัด 33](../../../../../../backend/src/modules/attachments/attachments.service.ts#L33)

```ts
export type UploadedFileLike = {
```

### `parseKind`

ฟังก์ชัน · export · [บรรทัด 40](../../../../../../backend/src/modules/attachments/attachments.service.ts#L40)

```ts
export function parseKind( kind: string | undefined, ): AttachmentKind | undefined
```

'image' | 'file' (หน้าเว็บ) -> IMAGE | FILE (ฐานข้อมูล)

### `toDto`

ฟังก์ชัน · [บรรทัด 49](../../../../../../backend/src/modules/attachments/attachments.service.ts#L49)

```ts
const toDto = (a: Attachment): AttachmentDto => ({
```

### `AttachmentsService`

Service / Provider · export · [บรรทัด 57](../../../../../../backend/src/modules/attachments/attachments.service.ts#L57)

```ts
export class AttachmentsService
```

ไฟล์แนบของ Request / Work Order: metadata ใน PostgreSQL, ตัวไฟล์บน NAS (ADR-0004)

#### `AttachmentsService.list`

method · [บรรทัด 67](../../../../../../backend/src/modules/attachments/attachments.service.ts#L67)

```ts
async list(owner: AttachmentOwner, kind?: string)
```

#### `AttachmentsService.upload`

method · [บรรทัด 73](../../../../../../backend/src/modules/attachments/attachments.service.ts#L73)

```ts
async upload( owner: AttachmentOwner, kindParam: string, file: UploadedFileLike | undefined, actor: AuthUser, )
```

อัปโหลด: ตรวจนามสกุล (allowlist) + magic bytes + ขนาด → เขียนลง NAS → บันทึก metadata

#### `AttachmentsService.open`

method · [บรรทัด 135](../../../../../../backend/src/modules/attachments/attachments.service.ts#L135)

```ts
async open(owner: AttachmentOwner, attachmentId: string)
```

เปิดไฟล์เป็น stream

#### `AttachmentsService.remove`

method · [บรรทัด 149](../../../../../../backend/src/modules/attachments/attachments.service.ts#L149)

```ts
async remove(owner: AttachmentOwner, attachmentId: string, actor: AuthUser)
```

#### `AttachmentsService.assertCanWrite`

method · [บรรทัด 178](../../../../../../backend/src/modules/attachments/attachments.service.ts#L178)

```ts
private async assertCanWrite(owner: AttachmentOwner, actor: AuthUser)
```

Work Order: แนบ / ลบไฟล์ได้เฉพาะผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ (Request ตรวจสิทธิ์ที่ controller แล้ว)

### `sanitizeName`

ฟังก์ชัน · export · [บรรทัด 193](../../../../../../backend/src/modules/attachments/attachments.service.ts#L193)

```ts
export function sanitizeName(raw: string)
```

ชื่อไฟล์ที่แสดง: multer ส่งชื่อมาเป็น latin1 → แปลงเป็น UTF-8 (ชื่อไทย), ตัด path และอักขระควบคุม
