# `backend/src/common/utils/date.util.ts`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/common/utils/`](README.md) · ไฟล์จริง: [`backend/src/common/utils/date.util.ts`](../../../../../../backend/src/common/utils/date.util.ts) · 61 บรรทัด

## ไฟล์นี้ทำอะไร

ตัวช่วยเรื่องวันที่: แปลงรูปแบบ YYYY-MM-DD, วันนี้ตามเวลาไทย, นับจำนวนวัน, ตรวจวันที่ และคำนวณวันของรอบตรวจถัดไป

## เชื่อมกับไฟล์อื่น

**ใช้ของจากไฟล์ในโปรเจกต์**

- [`backend/src/config/app.config.ts`](../../config/app.config.ts.md) — `appConfig`

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/common/utils/date.util.spec.ts`](date.util.spec.ts.md)
- [`backend/src/modules/dashboard/dashboard.service.ts`](../../modules/dashboard/dashboard.service.ts.md)
- [`backend/src/modules/inspection-occurrences/calendar.service.ts`](../../modules/inspection-occurrences/calendar.service.ts.md)
- [`backend/src/modules/inspection-occurrences/record.mapper.ts`](../../modules/inspection-occurrences/record.mapper.ts.md)
- [`backend/src/modules/inspection-occurrences/records.service.ts`](../../modules/inspection-occurrences/records.service.ts.md)
- [`backend/src/modules/inspection-occurrences/recurrence.service.ts`](../../modules/inspection-occurrences/recurrence.service.ts.md)
- [`backend/src/modules/inspection-occurrences/schedule-changes.service.ts`](../../modules/inspection-occurrences/schedule-changes.service.ts.md)
- [`backend/src/modules/notifications/notification-generator.service.ts`](../../modules/notifications/notification-generator.service.ts.md)
- [`backend/src/modules/notifications/notifications.service.ts`](../../modules/notifications/notifications.service.ts.md)
- [`backend/src/modules/reports/report.labels.ts`](../../modules/reports/report.labels.ts.md)
- [`backend/src/modules/reports/reports.service.ts`](../../modules/reports/reports.service.ts.md)
- [`backend/src/modules/work-orders/work-order.mapper.ts`](../../modules/work-orders/work-order.mapper.ts.md)
- [`backend/src/modules/work-orders/work-orders.service.ts`](../../modules/work-orders/work-orders.service.ts.md)

## ฟังก์ชัน / ส่วนประกอบในไฟล์

เรียงตามลำดับในไฟล์ · ข้อความใต้โค้ดมาจากคอมเมนต์เหนือฟังก์ชันนั้นในโค้ดจริง

### `pad2`

ฟังก์ชัน · export · [บรรทัด 4](../../../../../../backend/src/common/utils/date.util.ts#L4)

```ts
export function pad2(n: number)
```

เติม 0 ข้างหน้าให้ครบ 2 หลัก

### `ymd`

ฟังก์ชัน · export · [บรรทัด 9](../../../../../../backend/src/common/utils/date.util.ts#L9)

```ts
export function ymd(d: Date)
```

วันที่ (คอลัมน์ @db.Date — เก็บเป็นเที่ยงคืน UTC) -> 'YYYY-MM-DD'

### `parseYmd`

ฟังก์ชัน · export · [บรรทัด 14](../../../../../../backend/src/common/utils/date.util.ts#L14)

```ts
export function parseYmd(s: string)
```

'YYYY-MM-DD' -> Date (เที่ยงคืน UTC) สำหรับคอลัมน์ @db.Date

### `todayStr`

ฟังก์ชัน · export · [บรรทัด 19](../../../../../../backend/src/common/utils/date.util.ts#L19)

```ts
export function todayStr(now = new Date())
```

วันนี้ตามเวลาไทย (Asia/Bangkok) ในรูป 'YYYY-MM-DD'

### `diffDaysFromToday`

ฟังก์ชัน · export · [บรรทัด 29](../../../../../../backend/src/common/utils/date.util.ts#L29)

```ts
export function diffDaysFromToday(s: string, now = new Date())
```

จำนวนวันจากวันนี้ (เวลาไทย) ถึงวันที่กำหนด — ติดลบ = ผ่านมาแล้ว

### `isYmd`

ฟังก์ชัน · export · [บรรทัด 36](../../../../../../backend/src/common/utils/date.util.ts#L36)

```ts
export function isYmd(s: unknown): s is string
```

ตรวจรูปแบบ 'YYYY-MM-DD' และเป็นวันที่จริง

### `addInterval`

ฟังก์ชัน · export · [บรรทัด 48](../../../../../../backend/src/common/utils/date.util.ts#L48)

```ts
export function addInterval( start: Date, unit: 'DAY' | 'WEEK' | 'MONTH' | 'YEAR', n: number, ): Date
```

บวกช่วงเวลาให้วันที่ (@db.Date, UTC) — เดือน/ปี: ถ้าวันที่ไม่มีในเดือนปลายทางใช้วันสุดท้ายของเดือน (31 ม.ค. + 1 เดือน = 28/29 ก.พ.)
ใช้คำนวณจากวันแรกของชุดเสมอ (start + n × รอบ) จึงไม่ไหลเมื่อผ่านเดือนสั้น
