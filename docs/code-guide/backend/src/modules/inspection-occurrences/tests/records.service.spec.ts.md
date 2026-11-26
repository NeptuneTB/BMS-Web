# `backend/src/modules/inspection-occurrences/tests/records.service.spec.ts`

[หน้ารวม](../../../../../README.md) · [โฟลเดอร์ `backend/src/modules/inspection-occurrences/tests/`](README.md) · ไฟล์จริง: [`backend/src/modules/inspection-occurrences/tests/records.service.spec.ts`](../../../../../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts) · 175 บรรทัด

## ไฟล์นี้ทำอะไร

ชุดทดสอบกฎของ Request: ช่างตั้ง "เสร็จสิ้น" เองไม่ได้, การยืนยัน / ส่งกลับ, การตรวจฟอร์มไฟฟ้า

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/auth/auth-user.ts`](../../../common/auth/auth-user.ts.md) — `AuthUser`
- [`packages/shared/src/index.ts`](../../../../../packages/shared/src/index.ts.md) — `defaultPermissions`
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../records.service.ts.md) — `RecordsService`

**ใช้ไลบรารีภายนอก:** `vitest`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `user`

ฟังก์ชัน · [บรรทัด 6](../../../../../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts#L6)

```ts
const user = (
```

### `setup`

ฟังก์ชัน · [บรรทัด 20](../../../../../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts#L20)

```ts
function setup(row: { status: string } | null = { status: 'PENDING' })
```

### `describe('RecordsService — การเปลี่ยนสถานะ / การยืนยัน', () => {`

ชุดทดสอบ · [บรรทัด 52](../../../../../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts#L52)

```ts
describe('RecordsService — การเปลี่ยนสถานะ / การยืนยัน', () => {
```

### `describe('RecordsService.validateInspection', () => {`

ชุดทดสอบ · [บรรทัด 154](../../../../../../../backend/src/modules/inspection-occurrences/tests/records.service.spec.ts#L154)

```ts
describe('RecordsService.validateInspection', () => {
```
