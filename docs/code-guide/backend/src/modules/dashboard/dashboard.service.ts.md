# `backend/src/modules/dashboard/dashboard.service.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/dashboard/`](README.md) · ไฟล์จริง: [`backend/src/modules/dashboard/dashboard.service.ts`](../../../../../../backend/src/modules/dashboard/dashboard.service.ts) · 171 บรรทัด

## ไฟล์นี้ทำอะไร

นับตัวเลขจากฐานข้อมูล: งานค้าง ใกล้ถึงกำหนด เลยกำหนด รอยืนยัน คำขอเลื่อน/ข้ามรอบ Work Order แยกตามสถานะ / ความเร่งด่วน / หมวด

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/common/enums/record-status.enum.ts`](../../common/enums/record-status.enum.ts.md) — `OPEN_RECORD_STATUSES`, `RecordStatus`
- [`backend/src/common/enums/work-order-status.enum.ts`](../../common/enums/work-order-status.enum.ts.md) — `OPEN_WORK_ORDER_STATUSES`, `WorkOrderStatus`
- [`backend/src/common/utils/date.util.ts`](../../common/utils/date.util.ts.md) — `parseYmd`, `todayStr`, `ymd`
- [`backend/src/database/prisma.service.ts`](../../database/prisma.service.ts.md) — `PrismaService`
- [`backend/src/modules/equipment/equipment.repository.ts`](../equipment/equipment.repository.ts.md) — `toDevice`
- [`backend/src/modules/inspection-occurrences/auto-confirm.service.ts`](../inspection-occurrences/auto-confirm.service.ts.md) — `AutoConfirmService`

**ใช้ไลบรารีภายนอก:** `@nestjs/common`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/dashboard/dashboard.controller.ts`](dashboard.controller.ts.md)
- [`backend/src/modules/dashboard/dashboard.module.ts`](dashboard.module.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `DashboardService`

Service / Provider · export · [บรรทัด 21](../../../../../../backend/src/modules/dashboard/dashboard.service.ts#L21)

```ts
export class DashboardService
```

Dashboard (architecture 4.7): ภาพรวมงานตรวจ / รอบตรวจ / Work Order — อ่านจาก PostgreSQL ตรง ๆ ตอนเรียก
ช่วง "30 วันล่าสุด" นับจากวันที่ของรายการ (ไม่ใช่วันที่บันทึก)

#### `DashboardService.summary`

method · [บรรทัด 28](../../../../../../backend/src/modules/dashboard/dashboard.service.ts#L28)

```ts
async summary()
```
