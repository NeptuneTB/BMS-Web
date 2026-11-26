# `backend/src/common/filters/prisma-exception.filter.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/filters/`](README.md) · ไฟล์จริง: [`backend/src/common/filters/prisma-exception.filter.ts`](../../../../../../backend/src/common/filters/prisma-exception.filter.ts) · 31 บรรทัด

## ไฟล์นี้ทำอะไร

แปลง error จากฐานข้อมูลเป็นข้อความภาษาไทยที่เข้าใจได้: ข้อมูลซ้ำ / อ้างอิงข้อมูลที่ไม่มี → 409, ไม่พบข้อมูล → 404 (แทน 500)

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- `../../generated/prisma/client.ts` — Prisma Client ที่สร้างอัตโนมัติจาก [`backend/prisma/schema.prisma`](../../../prisma/schema.prisma.md) — `Prisma`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/filters/http-exception.filter.ts`](http-exception.filter.ts.md)
- [`backend/src/common/filters/prisma-exception.filter.spec.ts`](prisma-exception.filter.spec.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `fromPrismaError`

ฟังก์ชัน · export · [บรรทัด 15](../../../../../../backend/src/common/filters/prisma-exception.filter.ts#L15)

```ts
export function fromPrismaError(e: unknown): HttpException | null
```

แปลง error จาก Prisma ที่ service ไม่ได้ดักเอง เป็น HTTP error ภาษาไทย (แทน 500) — HttpExceptionFilter เรียกใช้
- P2002 ข้อมูลซ้ำ (unique) → 409
- P2003 / P2014 ยังมีข้อมูลอื่นอ้างถึง (foreign key) → 409
- P2025 ไม่พบข้อมูลที่จะแก้ / ลบ → 404
ไม่ใช่ error ของ Prisma หรือรหัสอื่น = null (ให้เป็น 500 ตามเดิม)
