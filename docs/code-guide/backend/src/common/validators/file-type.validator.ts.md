# `backend/src/common/validators/file-type.validator.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/validators/`](README.md) · ไฟล์จริง: [`backend/src/common/validators/file-type.validator.ts`](../../../../../../backend/src/common/validators/file-type.validator.ts) · 76 บรรทัด

## ไฟล์นี้ทำอะไร

ตรวจไฟล์ที่อัปโหลด: ดูนามสกุลว่าอนุญาตไหม และดูเนื้อไฟล์ (magic bytes) ว่าเป็นชนิดเดียวกับนามสกุลจริง กันไฟล์อันตรายที่เปลี่ยนชื่อมา

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/validators/file-type.validator.spec.ts`](file-type.validator.spec.ts.md)
- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md)
- [`backend/src/modules/attachments/attachments.service.ts`](../../modules/attachments/attachments.service.ts.md)
- [`backend/src/modules/client-config/client-config.controller.ts`](../../modules/client-config/client-config.controller.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `KNOWN_FILE_TYPES`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 5](../../../../../../backend/src/common/validators/file-type.validator.ts#L5)

```ts
export const KNOWN_FILE_TYPES: Record<string, string> = {
```

ชนิดไฟล์ที่ระบบตรวจเนื้อไฟล์ (magic bytes) ได้: นามสกุล -> MIME
ชนิดที่เปิดให้อัปโหลดจริงเลือกจากรายการนี้ใน .env (UPLOAD_FILE_EXTENSIONS) — ชนิดอื่นใส่ใน .env ไม่ได้

### `IMAGE_EXTENSIONS`

ค่าคงที่ / ตัวแปร · export · [บรรทัด 23](../../../../../../backend/src/common/validators/file-type.validator.ts#L23)

```ts
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
```

นามสกุลรูปที่แสดงในแกลเลอรีได้ (ปุ่ม + Image)

### `extOf`

ฟังก์ชัน · export · [บรรทัด 26](../../../../../../backend/src/common/validators/file-type.validator.ts#L26)

```ts
export const extOf = (name: string) =>
```

นามสกุลไฟล์ (ตัวพิมพ์เล็ก ไม่มีจุด)

### `mimeForName`

ฟังก์ชัน · export · [บรรทัด 30](../../../../../../backend/src/common/validators/file-type.validator.ts#L30)

```ts
export function mimeForName(fileName: string): string | null
```

MIME ตามนามสกุล (ไม่เชื่อ MIME ที่เบราว์เซอร์ส่งมา) — null = ชนิดที่ระบบไม่รู้จัก

### `startsWith`

ฟังก์ชัน · [บรรทัด 34](../../../../../../backend/src/common/validators/file-type.validator.ts#L34)

```ts
const startsWith = (b: Buffer, sig: number[], offset = 0) =>
```

### `matchesFileSignature`

ฟังก์ชัน · export · [บรรทัด 38](../../../../../../backend/src/common/validators/file-type.validator.ts#L38)

```ts
export function matchesFileSignature(buffer: Buffer, mime: string)
```

ตรวจ magic bytes ตรงกับชนิดไฟล์ (กันไฟล์ปลอมนามสกุล)
