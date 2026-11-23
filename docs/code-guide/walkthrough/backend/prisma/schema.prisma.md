# `backend/prisma/schema.prisma`

> อธิบายโค้ดทีละบรรทัด · ไฟล์จริง: [`backend/prisma/schema.prisma`](../../../../../backend/prisma/schema.prisma) · [กลับหน้ารวม](../../README.md)

## ภาพรวม

พิมพ์เขียวของฐานข้อมูล — เมื่อเขียนเสร็จ Prisma จะใช้ไฟล์นี้สร้างตารางใน PostgreSQL ให้อัตโนมัติ
ตอนนี้ยังไม่มีตารางจริง มีแค่รายชื่อตารางที่ต้องสร้าง (บรรทัดที่ขึ้นต้นด้วย // TODO: model ...) พร้อมข้อตกลงสำคัญของแต่ละตาราง
ชื่อในวงเล็บคือชื่อตารางจริงในฐานข้อมูล

## ทีละบรรทัด

> บรรทัดบนสุดของไฟล์จริงคือคอมเมนต์ "คู่มือไฟล์" (6 บรรทัด) ไม่ได้แสดงซ้ำที่นี่ เลขบรรทัดด้านล่างตรงกับไฟล์จริง

**บรรทัด 7–8**

```prisma
// Prisma schema — PostgreSQL (Prisma 7: connection URL อยู่ใน prisma.config.ts,
// runtime ต่อ DB ผ่าน @prisma/adapter-pg ใน PrismaService)
```

คอมเมนต์: ใช้ฐานข้อมูล PostgreSQL ที่อยู่ฐานข้อมูลอยู่ใน prisma.config.ts และตอนทำงานจริงเชื่อมผ่าน PrismaService

**บรรทัด 9**

```prisma
// กฎ: ใช้ TIMESTAMPTZ (@db.Timestamptz) เก็บ UTC, แสดงผล Asia/Bangkok
```

กฎ: เวลาทุกช่องเก็บเป็นเวลาสากล (UTC) แล้วแปลงเป็นเวลาไทยตอนแสดง

**บรรทัด 10**

```prisma
// ไม่เก็บไฟล์ใน DB เก็บแค่ storage_key + metadata
```

กฎ: ไม่เก็บตัวไฟล์ในฐานข้อมูล เก็บแค่ชื่อเก็บ (storage_key) กับข้อมูลประกอบ

**บรรทัด 12–14**

```prisma
generator client {
  provider = "prisma-client-js"
}
```

generator — ให้ Prisma สร้างชุดคำสั่งสำหรับโค้ด JavaScript/TypeScript (Prisma Client) จากพิมพ์เขียวนี้

**บรรทัด 16–18**

```prisma
datasource db {
  provider = "postgresql"
}
```

datasource — ฐานข้อมูลเป็นชนิด PostgreSQL

**บรรทัด 20**

```prisma
// ระบบใช้องค์กรเดียว และไม่มีตารางอาคาร/สถานที่ — ตำแหน่งเป็นข้อความ (open-questions ข้อ 1–2)
```

คอมเมนต์: ระบบใช้องค์กรเดียว และไม่มีตารางอาคาร/สถานที่ (ตำแหน่งเป็นข้อความ) — ตามคำตอบใน open-questions ข้อ 1–2

**บรรทัด 22**

```prisma
// ---------- Equipment ----------
```

หัวกลุ่มตารางอุปกรณ์

**บรรทัด 23**

```prisma
// TODO: model Equipment          (equipment)            unique: code; location เป็นข้อความ (บังคับกรอก)
```

ตารางอุปกรณ์ — รหัสอุปกรณ์ห้ามซ้ำ และตำแหน่งเป็นข้อความที่บังคับกรอก

**บรรทัด 24**

```prisma
// TODO: model EquipmentCategory  (equipment_categories)
```

ตารางหมวดอุปกรณ์

**บรรทัด 25**

```prisma
// TODO: model EquipmentType      (equipment_types)
```

ตารางชนิดอุปกรณ์

**บรรทัด 26**

```prisma
// TODO: model EquipmentModel     (equipment_models)
```

ตารางรุ่นอุปกรณ์

**บรรทัด 27**

```prisma
// TODO: model EquipmentDocument  (equipment_documents)
```

ตารางเอกสารประจำอุปกรณ์ (คู่มือ ใบรับประกัน ฯลฯ)

**บรรทัด 29**

```prisma
// ---------- Maintenance / Inspection ----------
```

หัวกลุ่มตารางแผนและการตรวจ

**บรรทัด 30**

```prisma
// TODO: model MaintenancePlan          (maintenance_plans)     recurrenceType + interval; รอบถัดไปนับจากวันที่กำหนดเท่านั้น
```

ตารางแผนบำรุงรักษา — ชนิดรอบ + ทุกกี่หน่วย และรอบถัดไปนับจากวันที่กำหนดเท่านั้น

**บรรทัด 31**

```prisma
// TODO: model InspectionTemplate       (inspection_templates)
```

ตารางแม่แบบ checklist

**บรรทัด 32**

```prisma
// TODO: model InspectionTemplateItem   (inspection_template_items)  คำตอบเป็น true/false เท่านั้น
```

ตารางหัวข้อใน checklist — คำตอบเป็นผ่าน/ไม่ผ่านเท่านั้น

**บรรทัด 33**

```prisma
// TODO: model InspectionOccurrence     (inspection_occurrences)  @@unique([maintenancePlanId, scheduledAt])
```

ตารางรอบตรวจ — แผนเดียวกันห้ามมีรอบในวันเวลาเดียวกันซ้ำ (กันสร้างซ้ำ)

**บรรทัด 34**

```prisma
// TODO: model InspectionAssignment     (inspection_assignments)
```

ตารางการมอบหมายรอบตรวจให้ช่าง

**บรรทัด 35**

```prisma
// TODO: model InspectionResult         (inspection_results)    approvalStatus + approvedBy/approvedAt (Admin อนุมัติ)
```

ตารางผลตรวจ — มีสถานะการอนุมัติ ผู้อนุมัติ และเวลาที่อนุมัติ

**บรรทัด 36**

```prisma
// TODO: model InspectionResultItem     (inspection_result_items)  passed: Boolean
```

ตารางผลตรวจรายหัวข้อ — passed เป็นจริง/เท็จ

**บรรทัด 37**

```prisma
// TODO: model ScheduleChangeRequest    (schedule_change_requests)  POSTPONE / SKIP — Technician ขอ, Admin อนุมัติ
```

ตารางคำขอเลื่อน/ข้ามรอบ — ช่างขอ Admin อนุมัติ

**บรรทัด 38**

```prisma
// TODO: model MaintenanceRequest       (maintenance_requests)  Request ตาม mockup (เดิม records): location เป็นข้อความ
```

ตาราง Request ตาม mockup (เดิมเรียก records) — ตำแหน่งเป็นข้อความ

**บรรทัด 40**

```prisma
// ---------- Work Orders ----------
```

หัวกลุ่มตารางงานซ่อม

**บรรทัด 41**

```prisma
// TODO: model WorkOrder       (work_orders)      ปิดงานต้องให้ Admin อนุมัติ (closeApprovedBy/At)
```

ตารางงานซ่อม — ปิดงานต้องให้ Admin อนุมัติ (เก็บผู้อนุมัติและเวลา)

**บรรทัด 42**

```prisma
// TODO: model WorkOrderTask   (work_order_tasks)
```

ตารางงานย่อยในงานซ่อม

**บรรทัด 43**

```prisma
// TODO: model RepairHistory   (repair_history)
```

ตารางประวัติการซ่อม

**บรรทัด 44**

```prisma
// (เมื่ออยู่ใน scope) SparePart / WorkOrderPart / Vendor
```

หมายเหตุ: ตารางอะไหล่ / ผู้ขาย จะทำเมื่ออยู่ในขอบเขต

**บรรทัด 46**

```prisma
// ---------- Users / Audit ----------
```

หัวกลุ่มตารางผู้ใช้และบันทึกการใช้งาน

**บรรทัด 47**

```prisma
// TODO: model User            (users)            passwordHash (bcrypt) — บัญชีเก็บในระบบเอง (ADR-0003)
```

ตารางผู้ใช้ — เก็บรหัสผ่านเป็น hash (bcrypt) บัญชีเก็บในระบบเอง (ไม่ใช้ Keycloak)

**บรรทัด 48**

```prisma
// TODO: model Role            (roles)
```

ตารางบทบาท

**บรรทัด 49**

```prisma
// TODO: model Permission      (permissions)
```

ตารางสิทธิ์

**บรรทัด 50**

```prisma
// TODO: model UserRole        (user_roles)       บทบาท: SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER
```

ตารางจับคู่ผู้ใช้กับบทบาท — บทบาทมี SUPER_ADMIN / ADMIN / TECHNICIAN / VIEWER

**บรรทัด 51**

```prisma
// TODO: model RolePermission  (role_permissions)
```

ตารางจับคู่บทบาทกับสิทธิ์

**บรรทัด 52**

```prisma
// TODO: model AuditLog        (audit_logs)
```

ตารางบันทึกการใช้งาน (ใครทำอะไรเมื่อไร)

**บรรทัด 54**

```prisma
// ---------- Supporting ----------
```

หัวกลุ่มตารางสนับสนุน

**บรรทัด 55**

```prisma
// TODO: model Attachment       (attachments)
```

ตารางข้อมูลไฟล์แนบ (ไม่ใช่ตัวไฟล์)

**บรรทัด 56**

```prisma
// TODO: model Notification     (notifications)
```

ตารางแจ้งเตือน

**บรรทัด 57**

```prisma
// TODO: model NotificationLog  (notification_logs) channel = IN_APP เท่านั้น (กระดิ่งบนเว็บ)
```

ตารางประวัติการส่งแจ้งเตือน — ช่องทางมีแค่ IN_APP (กระดิ่งบนเว็บ)

**บรรทัด 58**

```prisma
// TODO: model OutboxEvent      (outbox_events)
```

ตารางใบงาน Outbox (งานเบื้องหลังที่รอส่ง)

**บรรทัด 59**

```prisma
// TODO: model SystemSetting    (system_settings)
```

ตารางค่าตั้งระบบ
