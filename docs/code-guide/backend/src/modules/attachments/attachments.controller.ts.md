# `backend/src/modules/attachments/attachments.controller.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/attachments.controller.ts`](../../../../../../backend/src/modules/attachments/attachments.controller.ts) · 154 บรรทัด

## ไฟล์นี้ทำอะไร

API ไฟล์แนบ: รายการ / อัปโหลด / เปิดดู-ดาวน์โหลด / ลบ — ทั้งของ Request และ Work Order

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/decorators/api-file.decorator.ts`](../../common/decorators/api-file.decorator.ts.md) — `ApiFileUpload`
- [`backend/src/common/auth/auth-user.ts`](../../common/auth/auth-user.ts.md) — `AuthUser`
- [`backend/src/common/decorators/current-user.decorator.ts`](../../common/decorators/current-user.decorator.ts.md) — `CurrentUser`
- [`backend/src/common/decorators/permissions.decorator.ts`](../../common/decorators/permissions.decorator.ts.md) — `RequirePermissions`
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`
- [`backend/src/modules/attachments/attachments.repository.ts`](attachments.repository.ts.md) — `AttachmentOwner`
- [`backend/src/modules/attachments/attachments.service.ts`](attachments.service.ts.md) — `AttachmentsService`, `UploadedFileLike`

**ใช้ไลบรารีภายนอก:** `@nestjs/swagger`, `@nestjs/common`, `@nestjs/platform-express`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.module.ts`](attachments.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `uploadInterceptor`

ฟังก์ชัน · [บรรทัด 27](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L27)

```ts
const uploadInterceptor = () =>
```

### `streamOf`

ฟังก์ชัน · [บรรทัด 35](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L35)

```ts
async function streamOf( service: AttachmentsService, owner: AttachmentOwner, attachmentId: string, )
```

ส่งไฟล์เป็น stream — รูป / PDF เปิดในเบราว์เซอร์ได้ ที่เหลือดาวน์โหลด

### `AttachmentsController`

Controller (รับคำขอ API) · export · [บรรทัด 51](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L51)

```ts
export class AttachmentsController
```

ไฟล์แนบของ Request (ดูได้ทุกบทบาท — อัปโหลด/ลบ ต้องมีสิทธิ์แก้ไข)

#### `AttachmentsController.list`

method · [บรรทัด 59](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L59)

**API:** `GET /api/v1/records/:recordId/attachments`

```ts
list( @Param('recordId', ParseUUIDPipe) recordId: string, @Query('kind') kind?: string, )
```

รายการไฟล์แนบ (?kind=image|file)

#### `AttachmentsController.upload`

method · [บรรทัด 68](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L68)

**API:** `POST /api/v1/records/:recordId/attachments/:kind` — ต้องมีสิทธิ์ `records.edit`

```ts
upload( @Param('recordId', ParseUUIDPipe) recordId: string, @Param('kind') kind: string, @UploadedFile() file: UploadedFileLike | undefined, @CurrentUser() user: AuthUser, )
```

อัปโหลด (multipart field "file", kind = image | file)

#### `AttachmentsController.download`

method · [บรรทัด 82](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L82)

**API:** `GET /api/v1/records/:recordId/attachments/:attachmentId`

```ts
download( @Param('recordId', ParseUUIDPipe) recordId: string, @Param('attachmentId', ParseUUIDPipe) attachmentId: string, )
```

View / Open / Download

#### `AttachmentsController.remove`

method · [บรรทัด 91](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L91)

**API:** `DELETE /api/v1/records/:recordId/attachments/:attachmentId` — ต้องมีสิทธิ์ `records.edit`

```ts
remove( @Param('recordId', ParseUUIDPipe) recordId: string, @Param('attachmentId', ParseUUIDPipe) attachmentId: string, @CurrentUser() user: AuthUser, )
```

ลบไฟล์แนบ

### `WorkOrderAttachmentsController`

Controller (รับคำขอ API) · export · [บรรทัด 104](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L104)

```ts
export class WorkOrderAttachmentsController
```

ไฟล์แนบของ Work Order (ดูได้ทุกบทบาท — แนบ/ลบ: ผู้รับมอบหมาย ผู้เปิดงาน หรือผู้มีสิทธิ์จัดการ)

#### `WorkOrderAttachmentsController.list`

method · [บรรทัด 114](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L114)

**API:** `GET /api/v1/work-orders/:workOrderId/attachments`

```ts
list( @Param('workOrderId', ParseUUIDPipe) id: string, @Query('kind') kind?: string, )
```

#### `WorkOrderAttachmentsController.upload`

method · [บรรทัด 122](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L122)

**API:** `POST /api/v1/work-orders/:workOrderId/attachments/:kind` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.manage`

```ts
upload( @Param('workOrderId', ParseUUIDPipe) id: string, @Param('kind') kind: string, @UploadedFile() file: UploadedFileLike | undefined, @CurrentUser() user: AuthUser, )
```

#### `WorkOrderAttachmentsController.download`

method · [บรรทัด 135](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L135)

**API:** `GET /api/v1/work-orders/:workOrderId/attachments/:attachmentId`

```ts
download( @Param('workOrderId', ParseUUIDPipe) id: string, @Param('attachmentId', ParseUUIDPipe) attachmentId: string, )
```

#### `WorkOrderAttachmentsController.remove`

method · [บรรทัด 143](../../../../../../backend/src/modules/attachments/attachments.controller.ts#L143)

**API:** `DELETE /api/v1/work-orders/:workOrderId/attachments/:attachmentId` — ต้องมีสิทธิ์ `workOrders.work`, `workOrders.manage`

```ts
remove( @Param('workOrderId', ParseUUIDPipe) id: string, @Param('attachmentId', ParseUUIDPipe) attachmentId: string, @CurrentUser() user: AuthUser, )
```
