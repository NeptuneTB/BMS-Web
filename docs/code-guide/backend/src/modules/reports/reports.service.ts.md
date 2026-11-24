# `backend/src/modules/reports/reports.service.ts`

> [หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/src/modules/reports/`](README.md) · ไฟล์จริง: [`backend/src/modules/reports/reports.service.ts`](../../../../../../backend/src/modules/reports/reports.service.ts)

## ไฟล์นี้ทำอะไร

ตัวทำงานหลักของ "รายงาน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## เชื่อมกับไฟล์อื่น

**ไฟล์ที่เรียกใช้ไฟล์นี้**

- [`backend/src/modules/reports/reports.controller.ts`](reports.controller.ts.md)
- [`backend/src/modules/reports/reports.module.ts`](reports.module.ts.md)

## อธิบายทีละบรรทัด

> เลขบรรทัดตรงกับไฟล์จริง

**บรรทัด 1**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 3**

```ts
/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) */
```

คอมเมนต์: รายงาน + Export PDF/Excel (สร้างผ่าน worker)

**บรรทัด 4**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 5**

```ts
export class ReportsService {
```

เริ่มประกาศ class ReportsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 6**

```ts
  /** Inspection Due / Overdue */
```

คอมเมนต์: Inspection Due / Overdue

**บรรทัด 7–9**

```ts
  async inspectionDueOverdue(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน inspectionDueOverdue รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 11**

```ts
  /** Inspection Completion Rate */
```

คอมเมนต์: Inspection Completion Rate

**บรรทัด 12–14**

```ts
  async completionRate(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน completionRate รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 16**

```ts
  /** Failed Inspection / Findings */
```

คอมเมนต์: Failed Inspection / Findings

**บรรทัด 17–19**

```ts
  async failedFindings(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน failedFindings รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 21**

```ts
  /** Open Work Orders */
```

คอมเมนต์: Open Work Orders

**บรรทัด 22–24**

```ts
  async openWorkOrders(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน openWorkOrders รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 26**

```ts
  /** Repair History */
```

คอมเมนต์: Repair History

**บรรทัด 27–29**

```ts
  async repairHistory(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน repairHistory รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 31**

```ts
  /** Maintenance Cost */
```

คอมเมนต์: Maintenance Cost

**บรรทัด 32–34**

```ts
  async maintenanceCost(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน maintenanceCost รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 36**

```ts
  /** สั่งสร้างไฟล์รายงาน (เข้าคิว) */
```

คอมเมนต์: สั่งสร้างไฟล์รายงาน (เข้าคิว)

**บรรทัด 37–39**

```ts
  async requestExport(type: string, format: string, query: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน requestExport รับ ชนิด, รูปแบบไฟล์, ตัวกรอง, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 41**

```ts
  /** สถานะงาน export */
```

คอมเมนต์: สถานะงาน export

**บรรทัด 42–44**

```ts
  async getExportStatus(jobId: string) {
    // TODO
  }
```

ฟังก์ชัน getExportStatus รับ รหัสงานเบื้องหลัง (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 46**

```ts
  /** ดาวน์โหลดไฟล์รายงาน */
```

คอมเมนต์: ดาวน์โหลดไฟล์รายงาน

**บรรทัด 47–49**

```ts
  async downloadExport(jobId: string) {
    // TODO
  }
```

ฟังก์ชัน downloadExport รับ รหัสงานเบื้องหลัง (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 50**

```ts
}
```

ปิด class / รูปร่างข้อมูล
