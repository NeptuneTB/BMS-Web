# `backend/src/common/filters/prisma-exception.filter.spec.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/filters/`](README.md) · ไฟล์จริง: [`backend/src/common/filters/prisma-exception.filter.spec.ts`](../../../../../../backend/src/common/filters/prisma-exception.filter.spec.ts) · 22 บรรทัด

## ไฟล์นี้ทำอะไร

ชุดทดสอบตัวแปลง error ของฐานข้อมูล (ข้อมูลซ้ำ → 409, ไม่พบ → 404)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`
- [`backend/src/common/filters/prisma-exception.filter.ts`](prisma-exception.filter.ts.md) — `fromPrismaError`

**ใช้ไลบรารีภายนอก:** `vitest`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `prismaError`

ฟังก์ชัน · [บรรทัด 5](../../../../../../backend/src/common/filters/prisma-exception.filter.spec.ts#L5)

```ts
const prismaError = (code: string) =>
```

### `describe('fromPrismaError', () => {`

ชุดทดสอบ · [บรรทัด 11](../../../../../../backend/src/common/filters/prisma-exception.filter.spec.ts#L11)

```ts
describe('fromPrismaError', () => {
```
