# `backend/src/modules/reports/reports.service.ts`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/src/modules/reports/reports.service.ts`](../../../../../../../backend/src/modules/reports/reports.service.ts) · [กลับหน้ารวม](../../../../README.md)

## ภาพรวม

ตัวทำงานหลักของ "รายงาน" — เก็บกฎและขั้นตอนทางธุรกิจ แล้วเรียก repository เพื่ออ่าน/เขียนฐานข้อมูล ตอนนี้ทุกฟังก์ชันยังเป็น TODO

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (12 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 13**

```ts
import { Injectable } from '@nestjs/common';
```

ดึงเครื่องมือของ NestJS มาใช้: Injectable

**บรรทัด 15**

```ts
/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) */
```

คอมเมนต์: รายงาน + Export PDF/Excel (สร้างผ่าน worker)

**บรรทัด 16**

```ts
@Injectable()
```

ป้าย @Injectable — ให้ NestJS สร้างตัวนี้และส่งต่อให้ส่วนอื่นใช้ได้

**บรรทัด 17**

```ts
export class ReportsService {
```

เริ่มประกาศ class ReportsService (ตัวทำงาน) และส่งออกให้ไฟล์อื่นใช้

**บรรทัด 18**

```ts
  /** Inspection Due / Overdue */
```

คอมเมนต์: Inspection Due / Overdue

**บรรทัด 19–21**

```ts
  async inspectionDueOverdue(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน inspectionDueOverdue รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 8: ยังไม่ได้ทำ (TODO)
- บรรทัด 9: ปิดฟังก์ชัน

**บรรทัด 23**

```ts
  /** Inspection Completion Rate */
```

คอมเมนต์: Inspection Completion Rate

**บรรทัด 24–26**

```ts
  async completionRate(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน completionRate รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 13: ยังไม่ได้ทำ (TODO)
- บรรทัด 14: ปิดฟังก์ชัน

**บรรทัด 28**

```ts
  /** Failed Inspection / Findings */
```

คอมเมนต์: Failed Inspection / Findings

**บรรทัด 29–31**

```ts
  async failedFindings(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน failedFindings รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 18: ยังไม่ได้ทำ (TODO)
- บรรทัด 19: ปิดฟังก์ชัน

**บรรทัด 33**

```ts
  /** Open Work Orders */
```

คอมเมนต์: Open Work Orders

**บรรทัด 34–36**

```ts
  async openWorkOrders(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน openWorkOrders รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 23: ยังไม่ได้ทำ (TODO)
- บรรทัด 24: ปิดฟังก์ชัน

**บรรทัด 38**

```ts
  /** Repair History */
```

คอมเมนต์: Repair History

**บรรทัด 39–41**

```ts
  async repairHistory(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน repairHistory รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 28: ยังไม่ได้ทำ (TODO)
- บรรทัด 29: ปิดฟังก์ชัน

**บรรทัด 43**

```ts
  /** Maintenance Cost */
```

คอมเมนต์: Maintenance Cost

**บรรทัด 44–46**

```ts
  async maintenanceCost(query: unknown) {
    // TODO
  }
```

ฟังก์ชัน maintenanceCost รับ ตัวกรอง (ทำงานแบบรอผล)
- บรรทัด 33: ยังไม่ได้ทำ (TODO)
- บรรทัด 34: ปิดฟังก์ชัน

**บรรทัด 48**

```ts
  /** สั่งสร้างไฟล์รายงาน (เข้าคิว) */
```

คอมเมนต์: สั่งสร้างไฟล์รายงาน (เข้าคิว)

**บรรทัด 49–51**

```ts
  async requestExport(type: string, format: string, query: unknown, actorId: string) {
    // TODO
  }
```

ฟังก์ชัน requestExport รับ ชนิด, รูปแบบไฟล์, ตัวกรอง, ผู้ที่ทำรายการ (ทำงานแบบรอผล)
- บรรทัด 38: ยังไม่ได้ทำ (TODO)
- บรรทัด 39: ปิดฟังก์ชัน

**บรรทัด 53**

```ts
  /** สถานะงาน export */
```

คอมเมนต์: สถานะงาน export

**บรรทัด 54–56**

```ts
  async getExportStatus(jobId: string) {
    // TODO
  }
```

ฟังก์ชัน getExportStatus รับ รหัสงานเบื้องหลัง (ทำงานแบบรอผล)
- บรรทัด 43: ยังไม่ได้ทำ (TODO)
- บรรทัด 44: ปิดฟังก์ชัน

**บรรทัด 58**

```ts
  /** ดาวน์โหลดไฟล์รายงาน */
```

คอมเมนต์: ดาวน์โหลดไฟล์รายงาน

**บรรทัด 59–61**

```ts
  async downloadExport(jobId: string) {
    // TODO
  }
```

ฟังก์ชัน downloadExport รับ รหัสงานเบื้องหลัง (ทำงานแบบรอผล)
- บรรทัด 48: ยังไม่ได้ทำ (TODO)
- บรรทัด 49: ปิดฟังก์ชัน

**บรรทัด 62**

```ts
}
```

ปิด class / รูปร่างข้อมูล
