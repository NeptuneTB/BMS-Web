# `backend/src/modules/attachments/attachments.repository.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/attachments/`](README.md) · ไฟล์จริง: [`backend/src/modules/attachments/attachments.repository.ts`](../../../../../../backend/src/modules/attachments/attachments.repository.ts) · 51 บรรทัด

## ไฟล์นี้ทำอะไร

อ่าน / เขียนข้อมูลไฟล์แนบในฐานข้อมูล (ตัวไฟล์อยู่บน NAS)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `AttachmentKind`, `Prisma`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/attachments/attachments.controller.ts`](attachments.controller.ts.md)
- [`backend/src/modules/attachments/attachments.module.ts`](attachments.module.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](attachments.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `AttachmentOwner`

ชนิดข้อมูล (type) · export · [บรรทัด 6](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L6)

```ts
export type AttachmentOwner = { type: 'request' | 'work-order'; id: string };
```

เจ้าของไฟล์แนบ: Request หรือ Work Order

### `ownerWhere`

ฟังก์ชัน · [บรรทัด 8](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L8)

```ts
const ownerWhere = (o: AttachmentOwner): Prisma.AttachmentWhereInput =>
```

### `AttachmentsRepository`

Service / Provider · export · [บรรทัด 12](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L12)

```ts
export class AttachmentsRepository
```

อ่าน/เขียน metadata ไฟล์แนบ ผ่าน Prisma (ตัวไฟล์อยู่บน NAS)

#### `AttachmentsRepository.findByOwner`

method · [บรรทัด 16](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L16)

```ts
findByOwner(owner: AttachmentOwner, kind?: AttachmentKind)
```

#### `AttachmentsRepository.findOne`

method · [บรรทัด 23](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L23)

```ts
findOne(owner: AttachmentOwner, id: string)
```

#### `AttachmentsRepository.findOwner`

method · [บรรทัด 30](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L30)

```ts
async findOwner(owner: AttachmentOwner)
```

Request: มีอยู่ไหม / Work Order: ผู้เกี่ยวข้อง (null = ไม่พบ)

#### `AttachmentsRepository.create`

method · [บรรทัด 43](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L43)

```ts
create(data: Prisma.AttachmentUncheckedCreateInput)
```

#### `AttachmentsRepository.delete`

method · [บรรทัด 47](../../../../../../backend/src/modules/attachments/attachments.repository.ts#L47)

```ts
delete(id: string)
```
