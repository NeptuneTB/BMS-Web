# `backend/src/worker.ts`

[หน้ารวม](../../README.md) · [โฟลเดอร์ `backend/src/`](README.md) · ไฟล์จริง: [`backend/src/worker.ts`](../../../../backend/src/worker.ts) · 11 บรรทัด

## ไฟล์นี้ทำอะไร

จุดเริ่มต้นของ Worker: เปิดโปรแกรมงานเบื้องหลัง (WorkerModule) แยกจาก API — ไม่มีหน้าเว็บ / ไม่รับคำขอ HTTP

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/worker/worker.module.ts`](worker/worker.module.ts.md) — `WorkerModule`

**ใช้ไลบรารีภายนอก:** `@nestjs/core`

**ไฟล์ที่เรียกใช้ไฟล์นี้:** ไม่มีไฟล์ไหน import โดยตรง (เป็นจุดเริ่มต้น, ไฟล์ทดสอบ หรือถูกเรียกจากเครื่องมือ)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `bootstrap`

ฟังก์ชัน · [บรรทัด 5](../../../../backend/src/worker.ts#L5)

```ts
async function bootstrap()
```

Entry point ของ Background Worker (รันแยก process จาก API)

### `await bootstrap();`

คำสั่งเริ่มทำงาน · [บรรทัด 10](../../../../backend/src/worker.ts#L10)

```ts
await bootstrap();
```
