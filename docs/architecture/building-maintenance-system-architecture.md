# Building Maintenance System (Web) — Architecture & Technical Handoff

> เอกสารสรุปสำหรับส่งต่อให้ AI ตัวอื่นหรือทีมพัฒนา ใช้เป็นบริบทหลักในการวิเคราะห์ ออกแบบ และพัฒนาระบบ Building Maintenance System
>
> **สถานะ:** Architecture baseline / Draft สำหรับเริ่มออกแบบรายละเอียด  
> **ภาษาเอกสาร:** ไทย  
> **ประเภทระบบ:** Web Application สำหรับบริหารอุปกรณ์ ตรวจสอบตามกำหนด และบำรุงรักษาอาคาร  

---

## 1. เป้าหมายและขอบเขตโครงการ

พัฒนาระบบ **Building Maintenance System (BMS)** สำหรับองค์กร ใช้จัดการอุปกรณ์ในอาคาร วางแผนตรวจสอบตามรอบ บันทึกผลตรวจ ติดตามงานซ่อม จัดเก็บรูปภาพและเอกสาร แจ้งเตือนผู้รับผิดชอบ และสรุปผลผ่าน Dashboard/Reports

### 1.1 เงื่อนไขที่ได้รับการกำหนดแล้ว

- **Deployment:** On-premise ภายในองค์กร
- **จำนวนอุปกรณ์เป้าหมาย:** ประมาณ 500–5,000 เครื่อง
- **ทีมพัฒนา:** มากกว่า 5 คน
- **รูปแบบระบบ:** Web Application ใช้งานผ่าน Browser
- **สถาปัตยกรรมที่แนะนำ:** Modular Monolith แยก Background Worker
- **Frontend:** React + TypeScript + Vite
- **Backend:** NestJS + TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **File Storage:** NAS ที่ต่อกับ Server (NFS) — ไม่ใช้ Cloud (ADR-0004)
- **Background Jobs:** NestJS Worker + Redis + BullMQ
- **Identity:** บัญชีผู้ใช้และล็อกอินในระบบเอง (PostgreSQL) + RBAC — ไม่ใช้ Keycloak (ADR-0003)
- **Infrastructure:** Linux + Container Runtime + Nginx/HAProxy

### 1.2 เป้าหมายหลักของระบบ

1. จัดการองค์กร สถานที่ อาคาร ชั้น ห้อง และพื้นที่ติดตั้งอุปกรณ์
2. จัดการทะเบียนอุปกรณ์ (Equipment/Asset Register)
3. กำหนดแผนบำรุงรักษาเชิงป้องกัน (Preventive Maintenance Plan)
4. สร้างรายการตรวจสอบตามรอบเวลา (Inspection Occurrences)
5. จัดการ Checklist และบันทึกผลตรวจ
6. แนบรูปภาพ เอกสาร และหลักฐานการตรวจ
7. แจ้งซ่อม สร้าง Work Order มอบหมายงาน และติดตามสถานะ
8. เก็บประวัติการตรวจและประวัติการซ่อม
9. แจ้งเตือนงานใกล้ครบกำหนดและงานเกินกำหนด
10. แสดง Dashboard และออกรายงาน
11. ควบคุมสิทธิ์ตามบทบาทและขอบเขตพื้นที่
12. เก็บ Audit Log สำหรับตรวจสอบย้อนหลัง

### 1.3 สิ่งที่ยังไม่ควรสมมติเอง

ข้อมูลต่อไปนี้ยังต้องยืนยันกับผู้ว่าจ้าง/ผู้ดูแลระบบก่อนออกแบบรายละเอียดหรือกำหนดขนาด Server:

- จำนวนผู้ใช้งานทั้งหมดและจำนวนผู้ใช้งานพร้อมกัน (Concurrent Users)
- จำนวนอาคาร สถานที่ และองค์กร/บริษัทในระบบ
- ประเภทอุปกรณ์และความถี่ตรวจจริงของแต่ละประเภท
- จำนวนรูปภาพ/เอกสารเฉลี่ยต่อการตรวจ และขนาดไฟล์เฉลี่ย
- ระยะเวลาเก็บข้อมูลและเอกสาร (Retention Policy)
- ช่องทางแจ้งเตือนที่อนุญาต: Email, LINE, SMS หรือ In-app
- การเชื่อมต่อ Active Directory/LDAP ที่มีอยู่
- เป้าหมาย RPO/RTO และเวลาหยุดระบบที่ยอมรับได้
- ข้อกำหนดด้านความปลอดภัย การแบ่ง VLAN และการเข้าถึงจากภายนอก
- ข้อกำหนดด้านลายเซ็นอิเล็กทรอนิกส์ การอนุมัติ และเอกสารตามกฎหมาย (ถ้ามี)

ห้าม AI หรือทีมพัฒนาเดาค่าข้างต้นเป็นข้อกำหนดที่ตกลงแล้ว ต้องระบุเป็น Assumption หรือถามผู้ดูแลระบบก่อน

---

## 2. Architecture Decision

### 2.1 เลือก Modular Monolith แทน Microservices

ให้พัฒนา Backend เป็น Application หลักหนึ่งชุด แบ่ง Business Domain เป็น Module ชัดเจน และสามารถ Deploy แยก Process สำหรับ API กับ Worker ได้ แต่ยังใช้ Codebase และ Domain Model ร่วมกัน

**เหตุผล**

- ปริมาณ 500–5,000 อุปกรณ์ไม่ได้บังคับให้ใช้ Microservices
- ข้อมูลมีความสัมพันธ์กันสูง เช่น อาคาร–ห้อง–อุปกรณ์–แผนตรวจ–ผลตรวจ–งานซ่อม
- ลดความซับซ้อนของ Network Communication และ Distributed Transactions
- ใช้ PostgreSQL Transaction ควบคุมการเปลี่ยนข้อมูลที่เกี่ยวข้องกันได้ง่าย
- ทีมมากกว่า 5 คนสามารถแบ่งงานตาม Module ได้
- แยก Worker Process เพื่อไม่ให้งานเบื้องหลังรบกวน API ได้
- ภายหลังสามารถแยก Module เป็น Service ได้เมื่อมีเหตุผลทางธุรกิจหรือปัญหาด้าน Scale ชัดเจน

**ไม่เริ่มด้วย Microservices หรือ Kubernetes** เพียงเพราะทีมใหญ่หรือมีอุปกรณ์ 5,000 เครื่อง ควรมีตัวชี้วัดเรื่อง Throughput, Availability, Deployment Independence และภาระดูแลก่อนตัดสินใจ

### 2.2 Logical Architecture

```mermaid
flowchart TB
    U[Users: Admin / Engineer / Technician / Manager] --> W[Web Browser]
    W --> RP[Nginx / HAProxy]
    RP --> FE[React + TypeScript + Vite]
    FE --> API[NestJS REST API]
    API --> DB[(PostgreSQL)]
    API --> FS[Internal File Storage: NAS/NFS]
    API --> OB[(Outbox Events)]
    OB --> Q[Redis + BullMQ]
    Q --> WK[NestJS Background Worker]
    WK --> DB
    WK --> FS
    WK --> N[Notification Providers: SMTP / approved channels]
    MON[Prometheus / Grafana / Loki] -. monitoring .-> API
    MON -. monitoring .-> WK
    MON -. monitoring .-> DB
    MON -. monitoring .-> Q
```

### 2.3 แบ่ง Layer

1. **Client Layer:** Browser และ React Web Application
2. **Network/Entry Layer:** Firewall, Reverse Proxy, TLS, Nginx/HAProxy
3. **Application Layer:** NestJS API และ Business Modules
4. **Processing Layer:** Scheduler, Outbox Dispatcher, Redis/BullMQ, Worker
5. **Data Layer:** PostgreSQL และ File Storage
6. **Identity/Security Layer:** Auth ในระบบ, RBAC, Audit, Secret Management
7. **Infrastructure/Observability Layer:** Linux, Container Runtime, Backup, Prometheus, Grafana, Loki

---

## 3. Technology Stack และเหตุผลในการเลือก

### 3.1 Frontend

**เลือก:**

- React
- TypeScript
- Vite
- Ant Design
- React Router
- TanStack Query
- React Hook Form
- Zod
- Apache ECharts (Dashboard/Charts)
- Day.js (วันที่และเวลา)

**เหตุผล**

- React แบ่ง UI เป็น Component และพัฒนาแต่ละ Feature แยกส่วนได้
- TypeScript ช่วยตรวจชนิดข้อมูลและลดข้อผิดพลาดระหว่างพัฒนา
- Vite เหมาะกับ React SPA สำหรับระบบภายในองค์กร ไม่จำเป็นต้องมี Server-Side Rendering ตั้งแต่แรก
- Ant Design มี Table, Form, Date Picker, Calendar, Modal และ Component สำหรับระบบ Admin จำนวนมาก
- TanStack Query ช่วยจัดการ Server State, Cache, Refetch และ Loading/Error State
- React Hook Form + Zod ช่วยจัดการ Form และ Validation
- ECharts ใช้แสดง Dashboard และกราฟรายงาน

**ทำไมไม่เลือกตัวอื่นเป็นค่าเริ่มต้น**

- Vue: เป็นตัวเลือกที่ดีเช่นกัน แต่ไม่จำเป็นต้องเพิ่มอีก Framework หากทีมเลือก React แล้ว
- Angular: มีโครงสร้างครบและเหมาะกับองค์กร แต่มีรูปแบบและแนวทางที่ต้องเรียนรู้มากกว่า React สำหรับทีมที่ยังไม่มีมาตรฐาน Angular
- Next.js: เหมาะเมื่อมี SEO, Public Website หรือ Server Rendering; ระบบภายในที่ Login ก่อนใช้งานและแยก API อยู่แล้ว เริ่มด้วย React + Vite ได้ตรงไปตรงมากว่า
- Create React App: ไม่ใช้สำหรับโครงการใหม่ ให้ใช้ Vite ตามแนวทางปัจจุบันของโครงการ
- Bootstrap/Tailwind: ใช้ได้ แต่โครงการนี้เลือก Ant Design เป็น UI Component Library หลักเพื่อไม่ต้องสร้าง Data Table/Form จำนวนมากเอง ไม่ควรเพิ่ม UI Framework หลายตัวโดยไม่มีเหตุผล

### 3.2 Backend

**เลือก:**

- Node.js LTS
- TypeScript
- NestJS
- REST API
- Swagger/OpenAPI
- class-validator และ class-transformer หรือแนวทาง Validation ที่ทีมกำหนดเป็นมาตรฐานเดียว

**เหตุผล**

- NestJS มี Module, Controller, Provider/Service และ Dependency Injection
- มีแนวทาง Guards, Pipes, Interceptors และ Exception Filters
- เหมาะกับ Business Domain หลายส่วนและทีมที่แบ่งงานร่วมกัน
- TypeScript ใช้ร่วมกับ Frontend ได้ ลดจำนวนภาษาหลักที่ต้องดูแล
- Swagger/OpenAPI ทำให้ Frontend และ Backend ตกลง API Contract ร่วมกันได้

**เปรียบเทียบทางเลือก**

- Express.js: เบาและยืดหยุ่น แต่ทีมต้องกำหนดโครงสร้างและมาตรฐานเองมากกว่า NestJS
- Fastify: เน้น Performance และใช้เป็น Adapter ของ NestJS ได้ ไม่ใช่คู่แข่งที่ต้องเลือกแทนกันเสมอไป
- Laravel: เหมาะกับทีม PHP
- Django: เหมาะกับทีม Python
- Spring Boot: เหมาะกับทีม Java และระบบองค์กรที่ใช้ JVM
- ASP.NET Core: เหมาะกับองค์กร Microsoft/C#

NestJS เป็นการเลือกเพื่อความสม่ำเสมอของ TypeScript และโครงสร้าง Module ไม่ได้หมายความว่า Framework อื่นไม่ดี

### 3.3 Database และ ORM

**เลือก:**

- PostgreSQL เป็น Primary Relational Database
- Prisma เป็น ORM และ Migration Tool
- SQL โดยตรงสำหรับ Query/Report ที่ซับซ้อนเมื่อเหมาะสม

**เหตุผลที่เลือก PostgreSQL**

- ข้อมูลมี Relationships จำนวนมาก
- รองรับ Foreign Key, Constraints, Transactions, JOIN และ Indexes
- รองรับ JSONB สำหรับข้อมูลเสริมที่มีโครงสร้างยืดหยุ่น
- รองรับ Replication และ Point-in-Time Recovery เมื่อออกแบบ Backup/WAL ถูกต้อง

**ทำไมไม่เลือก MySQL เป็นค่าเริ่มต้น**

MySQL ใช้งานกับระบบนี้ได้ดี ไม่ได้มีข้อห้าม แต่เลือก PostgreSQL เป็นมาตรฐานเดียวเพื่อลดการตัดสินใจซ้ำ และใช้ความสามารถ SQL/JSONB ที่ต้องการได้สะดวก หากองค์กรมี MySQL เป็นมาตรฐานอยู่แล้ว ให้ประเมินต้นทุนการดูแลก่อนเปลี่ยน

**ทำไมไม่เลือก MongoDB เป็นฐานข้อมูลหลัก**

MongoDB เหมาะกับ Document Model และข้อมูลยืดหยุ่น แต่ Core Data ของระบบมีความสัมพันธ์เชิงธุรกิจชัดเจน จึงเลือก Relational Database เป็นฐานข้อมูลหลัก ไม่ได้ห้ามใช้ MongoDB กับงานเฉพาะทางในอนาคต

**เหตุผลที่เลือก Prisma**

- Type-safe Client สำหรับ TypeScript
- Schema ที่อ่านและ Review ได้
- Migration สำหรับควบคุมการเปลี่ยน Schema
- รองรับ Relations และ CRUD ทั่วไป

ทางเลือก: TypeORM และ Drizzle ใช้ได้เช่นกัน ให้เลือก ORM เดียวเป็นมาตรฐาน อย่าใช้หลาย ORM กับ Entity เดียวกันโดยไม่มีเหตุผล

### 3.4 Background Jobs / Scheduling

**เลือกเป้าหมาย:** NestJS Worker + Redis + BullMQ

หน้าที่:

- สร้าง Inspection Occurrences ตามรอบแผน
- แจ้งเตือนก่อนถึงกำหนด
- แจ้งเตือนเมื่อถึงกำหนด/เกินกำหนด
- ส่ง Email หรือช่องทางแจ้งเตือนที่องค์กรอนุมัติ
- สร้างรายงาน PDF/Excel
- ประมวลผลไฟล์และงานที่ใช้เวลานาน

**เหตุผลที่ใช้ Queue**

- ไม่ทำให้งานหนักค้างอยู่ใน HTTP Request
- รองรับ Retry, Delay, Worker Concurrency และ Job Priority
- แยก API Process กับ Worker Process ได้

**ทางเลือกตามระยะ**

- Prototype/ระบบเริ่มต้น: NestJS Schedule + PostgreSQL อาจเพียงพอ หากจำนวน Job ยังน้อยและมี Process เดียว
- Production ที่มีงานเบื้องหลังชัดเจน: ใช้ Redis + BullMQ ตาม Stack เป้าหมาย

**ข้อกำหนดสำคัญ:** PostgreSQL เป็นแหล่งข้อมูลจริง (Source of Truth) สำหรับแผนและรายการตรวจ Redis/BullMQ เป็นเพียงระบบ Queue ไม่ใช่ฐานข้อมูลหลักของ Schedule

### 3.5 Identity และ Access Management

**เลือก:** บัญชีผู้ใช้และระบบล็อกอินทำเองใน Backend (เก็บใน PostgreSQL) + Role-Based Access Control (RBAC) — ดู ADR-0003

เหตุผล:

- ใช้กับองค์กรเดียว ไม่เชื่อม LDAP/Active Directory และไม่ต้องมี SSO
- Admin เพิ่ม/ลบบัญชีผู้ใช้เองจากหน้า BMS
- ไม่ต้องดูแล Identity Provider แยกอีกระบบ

สิ่งที่ต้องทำเอง: hash รหัสผ่าน (bcrypt), จำกัดการล็อกอินผิด, นโยบายรหัสผ่าน, session/token ที่หมดอายุและเพิกถอนได้, audit log การล็อกอิน

Backend ยังต้องตรวจสอบ Permission และ Data Scope ทุกครั้ง ห้ามเชื่อเพียงการซ่อนปุ่มบน Frontend

### 3.6 File Storage สำหรับ On-premise

**ตัดสินแล้ว:** NAS ที่ต่อกับ Server ผ่าน NFS — ไม่ขึ้น Cloud (ADR-0004)

เหตุผล:

- เก็บไฟล์ไว้ในระบบขององค์กร
- เหมาะเมื่อองค์กรมี NAS อยู่แล้ว
- ดูแล Snapshot, RAID, Replication และ Backup ตามความสามารถของอุปกรณ์ได้
- ลดภาระพัฒนา Object Storage Cluster เอง

**ตัวเลือกเพิ่มเติม:**

- Ceph Object Gateway (RGW): เมื่อองค์กรต้องการ S3-Compatible Object Storage ภายในองค์กรและมีทีม Infrastructure ดูแล
- SeaweedFS: ทางเลือก Self-hosted Object Storage ที่ควรทำ Proof of Concept และทดสอบ Backup/Restore/API Compatibility ก่อนใช้งานจริง

**Cloudflare R2:** ตัดออกแล้ว — ไม่ใช้ Cloud Storage (ADR-0004)

**หลักออกแบบ:** สร้าง `FileStorageService` Interface ใน Backend เพื่อไม่ผูก Business Logic กับ NAS, NFS หรือ S3 API โดยตรง

### 3.7 Infrastructure และ Deployment

**เลือก:**

- Linux Server/VM
- Docker หรือ Podman (เลือก Container Runtime ตามมาตรฐานองค์กร)
- Nginx หรือ HAProxy เป็น Reverse Proxy/Load Balancer
- Docker Compose สำหรับ Development/Integration และ Deployment ขนาดเริ่มต้นที่เหมาะสม
- CI/CD ผ่าน GitLab CI หรือระบบที่องค์กรมี
- Private Container Registry
- Ansible สำหรับ Deployment Automation เมื่อจำเป็น

**ไม่เลือก Kubernetes ตั้งแต่แรก** เพราะเพิ่มภาระ Cluster, Networking, Storage, Security และ Monitoring โดยยังไม่มีข้อกำหนดรองรับที่ชัดเจน ให้พิจารณาใหม่เมื่อมีหลายระบบ/หลายทีม/หลาย Node และต้องการ Orchestration จริง

### 3.8 Monitoring และ Logging

**เลือก:**

- Prometheus — Metrics
- Grafana — Dashboard
- Loki — Logs
- Alertmanager — Alert Routing

ต้องติดตามอย่างน้อย:

- API latency, error rate และ request volume
- Worker queue depth, failed jobs และ retry count
- PostgreSQL connection, storage, replication lag และ backup status
- Redis health
- File Storage capacity และ I/O
- CPU, RAM, Disk และ Network ของ Server

### 3.9 Testing

- Jest: Unit/Integration Test ฝั่ง NestJS (ใช้ตาม Setup ของโครงการ)
- Vitest: Unit Test ฝั่ง Frontend
- Playwright: End-to-End Browser Test
- Testcontainers หรือ Environment ทดสอบแยก: Integration Test กับ PostgreSQL/Redis เมื่อจำเป็น

ใช้เครื่องมือเท่าที่จำเป็น แต่ต้องมี Test ครอบคลุม Business Logic สำคัญ โดยเฉพาะ Scheduler, Permission, Inspection และ Work Order

---

## 4. Business Modules

### 4.1 Core / Organization

- Organization
- Site / Campus
- Building
- Floor
- Room / Area / Location
- User
- Role
- Permission
- Team / Department (ถ้าจำเป็น)

### 4.2 Equipment Management

> **ตัดสินแล้ว:** รายการอุปกรณ์ (รหัส / ชื่อ / หมวด) ล็อกไว้ตายตัว ไม่มีหน้าเพิ่ม/ลบบนเว็บ — แก้ได้เฉพาะ Model, Serial Number และ Location (`docs/requirements/open-questions.md`)

- Equipment Register
- Equipment Category
- Equipment Type
- Manufacturer / Model
- Serial Number
- Equipment Code / Asset Tag
- Installation Date
- Warranty Expiration
- Location
- Criticality / Risk Level (ต้องกำหนดเกณฑ์ร่วมกับองค์กร)
- Equipment Status
- Equipment Documents
- Equipment History

### 4.3 Maintenance Planning

- Maintenance Plan
- Recurrence Rule / Interval
- Inspection Template
- Inspection Checklist Items
- Assigned Team / Technician
- Due Date / Effective Date
- Plan Activation / Suspension

### 4.4 Inspection Management

- Inspection Occurrence (รอบตรวจที่ระบบสร้าง)
- Inspection Assignment
- Inspection Result
- Checklist Result
- Pass / Fail / N/A
- Defect / Finding
- Corrective Action
- Inspection Attachments
- Approval (ถ้าองค์กรต้องการ)
- Inspection History

### 4.5 Work Order / Repair Management

- Work Request
- Work Order
- Work Order Task
- Assignment
- Priority
- Status Workflow
- Repair Notes
- Parts / Spare Parts (ถ้ามีขอบเขต)
- Vendor / Contractor (ถ้ามีขอบเขต)
- Cost / Labor (ถ้าต้องการติดตามค่าใช้จ่าย)
- Repair Attachments
- Closure / Verification

### 4.6 Notification

- In-app Notification
- Email Notification
- Notification Template
- Notification Rule
- Delivery Attempt / Notification Log
- Retry / Failed Delivery

ช่องทาง LINE, SMS หรือช่องทางภายนอกต้องตรวจสอบข้อกำหนดและการอนุมัติขององค์กรก่อนเลือก Provider

### 4.7 Reporting / Dashboard

- Equipment Summary
- Inspection Due / Overdue
- Inspection Completion Rate
- Failed Inspection / Findings
- Open Work Orders
- Repair History
- Maintenance Cost (ถ้ามีข้อมูล)
- Performance by Building / Team / Equipment Type
- Export PDF / Excel

### 4.8 Audit / System Administration

- Audit Log
- System Settings
- Reference Data
- Data Import / Export
- Backup / Restore Administration (เฉพาะผู้มีสิทธิ์)

---

## 5. Backend Module Structure

แนะนำแบ่งตาม Business Domain ไม่แบ่งตามชนิดไฟล์อย่างเดียว

```text
apps/api/src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── roles-permissions/
│   ├── equipment/
│   ├── maintenance-plans/
│   ├── inspection-templates/
│   ├── inspections/
│   ├── work-orders/
│   ├── attachments/
│   ├── notifications/
│   ├── reports/
│   ├── audit-logs/
│   └── settings/
├── common/
│   ├── decorators/
│   ├── guards/
│   ├── filters/
│   ├── interceptors/
│   ├── pipes/
│   └── validators/
├── database/
├── integrations/
│   └── file-storage/
├── config/
└── main.ts
```

โครงสร้างภายใน Module ตัวอย่าง:

```text
 equipment/
 ├── equipment.module.ts
 ├── equipment.controller.ts
 ├── equipment.service.ts
 ├── equipment.repository.ts
 ├── dto/
 ├── entities/        # Domain model ถ้าใช้
 └── tests/
```

ความรับผิดชอบ:

- Controller: รับ HTTP Request/Response และเรียก Use Case
- Service: Business Logic / Use Case
- Repository: อ่าน/เขียนข้อมูลผ่าน Prisma หรือ SQL
- DTO: กำหนดและ Validate Request/Response
- Guard: ตรวจ Authentication/Authorization
- Integration Adapter: เชื่อมระบบภายนอก เช่น File Storage

ไม่ควรให้ Controller ถือ Business Logic หรือให้ทุก Module Query ตารางของทุก Domain โดยไม่มี Interface/ขอบเขต

---

## 6. Frontend Structure

```text
apps/web/src/
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
├── modules/
│   ├── dashboard/
│   ├── buildings/
│   ├── locations/
│   ├── equipment/
│   ├── maintenance-plans/
│   ├── inspections/
│   ├── work-orders/
│   ├── notifications/
│   ├── reports/
│   └── users/
├── components/
│   ├── common/
│   ├── forms/
│   └── tables/
├── services/
├── hooks/
├── types/
├── utils/
└── main.tsx
```

ข้อกำหนด:

- แยก Feature ตาม Domain
- ใช้ TanStack Query สำหรับ Server State
- ใช้ React Hook Form + Zod สำหรับ Form/Validation
- ใช้ API Client ที่สร้างจาก OpenAPI หรือมี Type Contract ชัดเจน
- อย่า Import Prisma Entity หรือ Backend Internal Code มาใช้ใน Frontend
- ซ่อนปุ่มตาม Permission เพื่อ UX เท่านั้น; Backend ต้องตรวจสิทธิ์ซ้ำเสมอ

---

## 7. Database Design Baseline

### 7.1 กลุ่มตารางที่แนะนำ

**Organization / Location**

```text
organizations
sites
buildings
floors
rooms
locations
```

**Equipment**

```text
equipment
equipment_categories
equipment_types
equipment_models
equipment_documents
```

**Maintenance / Inspection**

```text
maintenance_plans
inspection_templates
inspection_template_items
inspection_occurrences
inspection_assignments
inspection_results
inspection_result_items
```

**Work Orders**

```text
work_orders
work_order_tasks
repair_history
spare_parts
work_order_parts
vendors
```

บางตาราง เช่น `spare_parts`, `vendors` และ `work_order_parts` ให้สร้างเมื่ออยู่ใน Scope ที่องค์กรต้องการจริง

**Identity / Audit**

```text
users
roles
permissions
user_roles
role_permissions
audit_logs
```

ตาราง `users` เก็บ password เป็น hash เท่านั้น (bcrypt) ห้ามเก็บรหัสผ่านแบบอ่านได้ — ADR-0003

**Supporting**

```text
attachments
notifications
notification_logs
outbox_events
system_settings
```

### 7.2 ความสัมพันธ์หลัก

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ SITES : owns
    SITES ||--o{ BUILDINGS : contains
    BUILDINGS ||--o{ FLOORS : contains
    FLOORS ||--o{ ROOMS : contains
    ROOMS ||--o{ EQUIPMENT : contains
    EQUIPMENT ||--o{ MAINTENANCE_PLANS : has
    MAINTENANCE_PLANS ||--o{ INSPECTION_OCCURRENCES : generates
    INSPECTION_TEMPLATES ||--o{ INSPECTION_TEMPLATE_ITEMS : contains
    INSPECTION_OCCURRENCES ||--o| INSPECTION_RESULTS : produces
    INSPECTION_RESULTS ||--o{ INSPECTION_RESULT_ITEMS : contains
    INSPECTION_RESULTS ||--o{ ATTACHMENTS : has
    EQUIPMENT ||--o{ WORK_ORDERS : has
    WORK_ORDERS ||--o{ WORK_ORDER_TASKS : contains
    WORK_ORDERS ||--o{ ATTACHMENTS : has
```

### 7.3 หลักการสำคัญ: Plan แยกจาก Occurrence

**`maintenance_plans`** คือกฎหรือแผน เช่น GEN-001 ต้องตรวจทุก 30 วัน

**`inspection_occurrences`** คือรายการตรวจแต่ละรอบที่ระบบสร้าง เช่น วันที่ 1 ธันวาคม, 31 ธันวาคม และ 30 มกราคม

อย่าเก็บเฉพาะ `next_inspection_date` แล้วคำนวณประวัติย้อนหลังจากค่าวันล่าสุด เพราะจะทำให้การเปลี่ยนแผน การเลื่อนกำหนด และประวัติจริงตรวจสอบได้ยาก

ข้อมูลของ Occurrence ควรมีอย่างน้อย:

- ID
- maintenance_plan_id
- equipment_id (ถ้าจำเป็นต่อ Query)
- scheduled_at (TIMESTAMPTZ)
- due_at (ถ้าแยกจาก scheduled time)
- status
- assigned_to / assigned_team (ตามแบบข้อมูลที่เลือก)
- generated_at
- completed_at
- created_at / updated_at

### 7.4 สถานะตัวอย่าง

Equipment:

```text
ACTIVE
INACTIVE
UNDER_MAINTENANCE
RETIRED
```

Inspection Occurrence:

```text
PLANNED
ASSIGNED
IN_PROGRESS
COMPLETED
OVERDUE
CANCELLED
SKIPPED
```

Work Order:

```text
OPEN
TRIAGED
ASSIGNED
IN_PROGRESS
ON_HOLD
COMPLETED
VERIFIED
CLOSED
CANCELLED
```

สถานะจริงและการเปลี่ยนสถานะต้องกำหนดเป็น State Transition ที่ตรวจสอบได้ ไม่ควรให้ Frontend เปลี่ยนสถานะอะไรก็ได้โดยตรง

### 7.5 Database Rules

- ใช้ Primary Key และ Foreign Key อย่างชัดเจน
- ใช้ Unique Constraints กับ Business Key เช่น Equipment Code ตาม Scope ที่ตกลง
- สร้าง Index จาก Query Pattern จริง โดยเฉพาะ `equipment_id`, `maintenance_plan_id`, `scheduled_at`, `status`, `building_id` และ Foreign Keys ที่ใช้ JOIN/Filter
- ใช้ `TIMESTAMPTZ` สำหรับวันเวลา
- เก็บเวลาเป็น UTC และแสดงผลตาม `Asia/Bangkok` สำหรับผู้ใช้ในไทย
- ใช้ Transaction เมื่อข้อมูลหลายตารางต้องสำเร็จพร้อมกัน
- ใช้ Soft Delete เฉพาะข้อมูลที่ต้องเก็บประวัติ ไม่ใช้แทน Retention Policy ทุกกรณี
- ใช้ Prisma Migration ผ่าน Version Control
- ไม่เก็บรูป/ไฟล์ใหญ่ใน PostgreSQL เป็นแนวทางหลัก
- ห้ามใช้เวลาจาก Browser เป็น Source of Truth สำหรับ Scheduler

---

## 8. Inspection Scheduling และ Notification Design

### 8.1 Functional Flow

1. ผู้ดูแลสร้าง Equipment
2. สร้าง Maintenance Plan และเลือก Recurrence/Interval
3. ผูก Inspection Template และผู้รับผิดชอบ
4. Scheduler สร้าง Inspection Occurrences ล่วงหน้าตามช่วงที่กำหนด
5. ระบบบันทึก Occurrence ลง PostgreSQL
6. สร้าง Notification Jobs ผ่าน Outbox/Queue
7. Worker ส่งการแจ้งเตือนก่อนกำหนด/ถึงกำหนด/เกินกำหนด
8. Technician เปิดรายการและเริ่มตรวจ
9. บันทึก Checklist, Result, Finding และ Attachments
10. หากพบปัญหา สร้างหรือเชื่อม Work Order
11. ปิดงานและบันทึกประวัติ
12. Dashboard/Report อ่านข้อมูลจาก PostgreSQL

### 8.2 หลักการ Recurrence

รองรับรูปแบบรอบตรวจ เช่น:

- ทุก N วัน
- รายสัปดาห์
- รายเดือน
- รายปี
- วันที่กำหนดเองหรือปฏิทินเฉพาะ (ต้องยืนยัน Requirement)

ต้องกำหนดให้ชัดว่า Recurrence คำนวณจากอะไร:

- Fixed schedule: ยึดวันที่ตามแผนเดิม
- Completion-based: คำนวณรอบถัดไปจากวันที่ตรวจเสร็จ

สองแบบนี้มีผลต่างกัน ต้องให้ Business Owner เลือกต่อประเภทแผน และเก็บกฎดังกล่าวลง Database

ต้องกำหนดกรณี:

- ตรวจเสร็จก่อนกำหนด
- ตรวจล่าช้า
- เลื่อนกำหนด
- ยกเลิกรอบ
- อุปกรณ์หยุดใช้งาน
- ปรับรอบแผนกลางคัน
- วันหยุด/วันหยุดองค์กร
- ผู้รับผิดชอบเปลี่ยน

### 8.3 Notification Rules

ตัวอย่างค่าตั้งต้นที่ปรับได้:

```text
7 days before due date
3 days before due date
1 day before due date
On due date
After overdue
```

ค่าข้างต้นเป็นตัวอย่าง ต้องให้ผู้ดูแลระบบกำหนดได้ ไม่ควร hardcode

### 8.4 Outbox Pattern

ต้องป้องกันกรณีบันทึก Inspection Occurrence ใน PostgreSQL สำเร็จ แต่ส่ง Job ไป Redis ไม่สำเร็จ

แนวทาง:

1. ใน Database Transaction เดียวกัน สร้าง/อัปเดต Occurrence และเขียน `outbox_events`
2. Outbox Dispatcher อ่าน Event ที่ยังไม่ถูกส่ง
3. ส่ง Job เข้า BullMQ
4. ทำเครื่องหมาย Event ว่าส่งแล้วเมื่อยืนยันการส่งสำเร็จ
5. หากส่งไม่สำเร็จให้ Retry ตามนโยบาย
6. Worker ต้อง Idempotent เพื่อไม่ทำงานซ้ำแล้วสร้างผลซ้ำ

### 8.5 Idempotency และ Duplicate Prevention

- ใช้ Unique Constraint เพื่อป้องกันสร้าง Occurrence ซ้ำ
- ใช้ `idempotency_key` หรือ Business Key สำหรับ Notification/Job ที่มีโอกาสถูกส่งซ้ำ
- Worker ต้องตรวจว่าผลลัพธ์ถูกบันทึกแล้วหรือไม่ก่อนทำซ้ำ
- เก็บ Delivery Status/Attempt ใน `notification_logs`
- ไม่ถือว่า BullMQ Queue เป็นหลักฐานสุดท้ายว่างานธุรกิจสำเร็จ ต้องตรวจผลใน PostgreSQL

ตัวอย่างแนวคิด Unique Key:

```sql
CREATE UNIQUE INDEX uq_inspection_occurrence
ON inspection_occurrences (maintenance_plan_id, scheduled_at);
```

ต้องตรวจว่าการเปลี่ยน Recurrence และ Time Zone ไม่ทำให้ Unique Key ขัดกับ Business Rule ก่อนใช้จริง

---

## 9. File Storage Design

### 9.1 ข้อมูลที่จัดเก็บ

- รูปภาพอุปกรณ์
- รูปก่อน/หลังตรวจสอบ
- รูปความเสียหาย
- คู่มือ PDF
- ใบรับรองและเอกสาร Warranty
- เอกสารแจ้งซ่อม
- รายงาน PDF/Excel

File types ที่อาจอนุญาต (ต้องกำหนด Allowlist):

```text
JPG / JPEG
PNG
WEBP
PDF
DOCX
XLSX
CSV
```

ไม่เปิดรับไฟล์ทุกชนิดโดยอัตโนมัติ ให้กำหนดประเภทที่จำเป็นจริง โดยเฉพาะไฟล์ Executable, Script และ Archive ต้องมีนโยบายแยก

### 9.2 Attachments Metadata

ตัวอย่างตาราง:

```sql
CREATE TABLE attachments (
    id BIGSERIAL PRIMARY KEY,
    equipment_id BIGINT NULL,
    inspection_id BIGINT NULL,
    work_order_id BIGINT NULL,
    file_name VARCHAR(255) NOT NULL,
    storage_key VARCHAR(500) NOT NULL,
    storage_provider VARCHAR(50) NOT NULL,
    file_type VARCHAR(150),
    file_size BIGINT NOT NULL,
    checksum_sha256 VARCHAR(64),
    uploaded_by BIGINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

ปรับ Foreign Key ให้ตรงกับ Schema จริง และพิจารณาใช้ตารางกลางแบบ Polymorphic หรือ Attachment Relation Table หากไฟล์หนึ่งเชื่อมได้หลาย Domain โดยไม่ต้องมี Nullable Foreign Key จำนวนมาก

**ไม่เก็บ File Binary ใน `storage_key`** เก็บเฉพาะที่อยู่/Key และ Metadata ส่วนไฟล์จริงอยู่ใน Storage

### 9.3 Storage Abstraction

กำหนด Interface ใน Backend เช่น:

```typescript
export interface FileStorageService {
  putObject(input: PutObjectInput): Promise<StoredObject>;
  getObject(input: GetObjectInput): Promise<Readable>;
  deleteObject(input: DeleteObjectInput): Promise<void>;
  exists(input: GetObjectInput): Promise<boolean>;
}
```

Implementation สำหรับ NFS จะอ่าน/เขียนผ่าน Path ที่กำหนดและตรวจ Path Traversal ส่วน S3-compatible Implementation จะใช้ S3 API ตาม Provider

### 9.4 Upload Flow

สำหรับ NAS/NFS:

1. Frontend ส่งไฟล์ให้ NestJS ผ่าน Upload Endpoint
2. Backend ตรวจ Authentication, Permission, Size, MIME และ File Signature
3. Backend ตรวจ Malware ตามนโยบายองค์กร
4. Backend สร้าง Storage Key ที่ไม่ใช้ชื่อไฟล์ผู้ใช้เป็น Path โดยตรง
5. Backend เขียนไฟล์ลง Storage
6. Backend บันทึก Metadata ใน PostgreSQL
7. หากบันทึก Metadata ล้มเหลว ต้องมีการ Cleanup/Recovery เพื่อไม่ให้เกิด Orphan File

สำหรับ S3-compatible Storage ภายใน (ไม่ได้ใช้ — ระบบเก็บไฟล์บน NAS ผ่าน NFS ตาม ADR-0004 ไฟล์จึงวิ่งผ่าน Backend เสมอ):

- อาจใช้ Presigned URL เพื่อให้ Browser Upload โดยตรง
- Backend เป็นผู้สร้าง URL หลังตรวจสิทธิ์และกำหนด Key/Expiry
- ต้องกำหนด CORS ภายในและไม่เปิด Bucket เป็น Public

### 9.5 File Security

- ตรวจนามสกุล, MIME Type และ File Signature
- จำกัดขนาดและจำนวนไฟล์
- สร้างชื่อ/Key ฝั่ง Server
- ป้องกัน Path Traversal
- Malware Scan ตามนโยบายองค์กร
- Private Storage เป็นค่าเริ่มต้น
- ตรวจ Permission ทุกครั้งก่อน Download
- ใช้ HTTPS
- เก็บ Checksum หากต้องตรวจความสมบูรณ์ของไฟล์
- มี Backup/Restore แยกจาก Database

---

## 10. API Design Baseline

ใช้ REST API และ Version Prefix:

```text
/api/v1
```

ตัวอย่าง Endpoint Group:

```text
/api/v1/auth
/api/v1/users
/api/v1/roles
/api/v1/organizations
/api/v1/buildings
/api/v1/locations
/api/v1/equipment
/api/v1/maintenance-plans
/api/v1/inspection-templates
/api/v1/inspection-occurrences
/api/v1/inspection-results
/api/v1/work-orders
/api/v1/attachments
/api/v1/notifications
/api/v1/reports
/api/v1/audit-logs
```

ตัวอย่าง REST endpoints:

```text
GET    /api/v1/equipment
POST   /api/v1/equipment
GET    /api/v1/equipment/:id
PATCH  /api/v1/equipment/:id

GET    /api/v1/inspection-occurrences
GET    /api/v1/inspection-occurrences/:id
POST   /api/v1/inspection-occurrences/:id/start
POST   /api/v1/inspection-occurrences/:id/complete

POST   /api/v1/work-orders
GET    /api/v1/work-orders/:id
PATCH  /api/v1/work-orders/:id

POST   /api/v1/attachments
GET    /api/v1/attachments/:id/download
```

แนวทาง:

- ใช้ DTO ตรวจ Request
- กำหนด Pagination, Sorting และ Filtering ที่เป็นมาตรฐานเดียว
- ใช้ Error Response Format กลาง
- ใช้ OpenAPI/Swagger เป็น API Contract
- ไม่เปิดเผย Internal Error/Stack Trace ต่อผู้ใช้
- ตรวจ Authorization และ Scope ฝั่ง Backend ทุก Endpoint
- ใช้ Idempotency กับ Operation ที่อาจถูก Retry
- กำหนด Rate Limit ตามความเสี่ยงและการใช้งานจริง

---

## 11. Authentication, Authorization และ Audit

### 11.1 Authentication

- Backend เป็นผู้ตรวจชื่อผู้ใช้/รหัสผ่านเอง (ไม่ใช้ Keycloak — ADR-0003)
- รหัสผ่านเก็บเป็น hash (bcrypt) และจำกัดจำนวนครั้งที่ล็อกอินผิด
- Session/Access Token ต้องมีอายุเหมาะสม ต่ออายุตามนโยบาย และเพิกถอนได้ทันทีเมื่อปิดบัญชี
- ห้ามเก็บ Secret ใน Frontend
- หากใช้ Browser Token Storage ต้องประเมิน XSS/CSRF และเลือกวิธีเก็บ Token อย่างรอบคอบ

### 11.2 RBAC Roles ตัวอย่าง

**ตัดสินแล้ว (ADR-0002):** มี 4 บทบาท — ตารางสิทธิ์เต็มอยู่ที่ `docs/requirements/role-permission-matrix.md`

- Super Admin: ทำได้ทุกอย่างของ Admin + จัดการบัญชี Admin
- Admin: จัดการบัญชีช่าง/ผู้ใช้ทั่วไป, แจ้งงาน (My Request), ยืนยัน/อนุมัติงาน, ลบรายการ
- Technician: บันทึกผลตรวจ/ซ่อม และส่งงานให้ Admin ยืนยัน
- Viewer: ดูข้อมูลอย่างเดียว (ไม่มี My Request)

### 11.3 Data Scope

นอกจาก Role ต้องมีขอบเขตข้อมูล เช่น:

- Organization
- Site
- Building
- Department/Team
- Assigned Work

ตัวอย่าง: Technician อาจดูได้เฉพาะอาคารหรือรายการงานที่ได้รับมอบหมาย แม้มี Role เป็น Technician เหมือนกัน

### 11.4 Audit Log

เก็บอย่างน้อย:

- Actor/User ID
- Action
- Entity Type / Entity ID
- Timestamp
- Before/After หรือ Change Summary ตามระดับที่ต้องการ
- IP/Client Info ตามนโยบายองค์กร
- Correlation/Request ID

ต้องระวังไม่บันทึก Password, Secret, Access Token หรือข้อมูลอ่อนไหวเกินจำเป็น

---

## 12. On-premise Infrastructure และ Network

### 12.1 Logical Deployment

```text
Users (อยู่ที่ไหนก็ได้: เน็ตบ้าน / มือถือ / เน็ตองค์กร)
     |
Internet (HTTPS 443 เท่านั้น)
     |
Firewall / VLAN
     |
Nginx / HAProxy
     |
     +----------------------------+
     |                            |
     v                            v
Frontend Static App           NestJS API
                                  |
                 +----------------+----------------+
                 |                |                |
                 v                v                v
             PostgreSQL        Redis          NAS / NFS
                 |                |
                 v                v
          Standby/Backup      NestJS Worker
                                  |
                                  v
                           SMTP / Approved Provider
```

Monitoring และ Internal Registry อาจอยู่บน VM/Server แยก หรือวางร่วมกับ Infrastructure Cluster ตาม Capacity และ Security Requirement

### 12.2 Network Segmentation

**ตัดสินแล้ว: เข้าเว็บได้จาก Internet ที่ไหนก็ได้** — ตัว Server และ NAS ยังอยู่ในองค์กร (ADR-0004)

- เปิดเฉพาะ Reverse Proxy (Nginx) ออก Internet ที่ HTTPS 443 (และ 80 ไว้ redirect ไป 443 / ต่ออายุใบรับรอง) — Port อื่นปิดหมด
- Public DNS (เช่น `bms.<โดเมนองค์กร>`) ชี้ไปที่ Public IP ของ Firewall/Reverse Proxy
- ใบรับรอง TLS จาก CA สาธารณะ (เช่น Let's Encrypt หรือใบที่องค์กรซื้อ) — CA ภายในใช้ไม่ได้ เพราะเครื่องนอกองค์กรไม่รู้จัก
- API, Worker, PostgreSQL, Redis และ NAS อยู่หลัง Firewall ไม่มี Public IP
- เพราะเปิดสู่ Internet ต้องมีเพิ่ม: จำกัดจำนวนครั้งล็อกอินผิด / ล็อกบัญชีชั่วคราว, rate limit ที่ Nginx, security headers (HSTS ฯลฯ), รหัสผ่านขั้นต่ำที่เข้มขึ้น, audit log การล็อกอิน, อัปเดตแพตช์สม่ำเสมอ และพิจารณา MFA สำหรับ Admin

- Client VLAN เข้าถึงเฉพาะ Reverse Proxy/API ผ่าน Port ที่อนุญาต
- Application VLAN เข้าถึง PostgreSQL, Redis และ Storage เฉพาะ Port ที่ต้องใช้
- Database ไม่เปิดให้ User Network เข้าถึงโดยตรง
- Redis ไม่เปิดให้ Client Network เข้าถึง
- Storage ไม่เปิด Public
- Admin/Management Access จำกัดจาก Management Network
- TLS สำหรับ Traffic ที่มีข้อมูลสำคัญ

### 12.3 Availability

ระดับเริ่มต้น:

- แยก VM/Container สำหรับ API, Worker, Database, Redis และ Storage ตามทรัพยากร
- มี Backup ที่แยกจากเครื่อง Production
- มี Monitoring และ Alert

ระดับ HA ที่สูงขึ้น:

- API หลาย Instance หลัง Load Balancer
- PostgreSQL Primary/Standby พร้อม Failover Design
- Redis Persistence/Recovery และ HA ตามความจำเป็น
- NAS HA/Replication หรือ Distributed Storage
- Reverse Proxy/Load Balancer สำรอง
- ทดสอบ Failover และ Restore

**หมายเหตุ:** การมี PostgreSQL Standby ไม่เท่ากับ Backup และ RAID ไม่เท่ากับ Backup

---

## 13. Backup, Disaster Recovery และ RPO/RTO

ต้องตกลง RPO/RTO กับองค์กรก่อนออกแบบ Production Final

- **RPO:** ยอมรับการสูญหายของข้อมูลย้อนหลังได้เท่าไร
- **RTO:** ระบบต้องกลับมาใช้งานได้ภายในเวลาเท่าไร

แนวทาง Backup:

| ข้อมูล | แนวทาง |
|---|---|
| PostgreSQL | Base/Full Backup + WAL Archive ตาม Recovery Objective |
| File Storage | NAS Snapshot + Backup Copy แยกชุด |
| Application | Git Repository + Versioned Container Images |
| Configuration | Backup แบบเข้ารหัสและควบคุมสิทธิ์ |
| Secrets | เก็บในระบบจัดการ Secret ที่ปลอดภัย ไม่เก็บ Plaintext ใน Git |

ต้องมี:

- Backup Retention Policy
- สำเนา Backup คนละ Storage/Failure Domain
- Offline หรือ Immutable Copy ตามความเสี่ยง Ransomware
- เข้ารหัส Backup
- Restore Test เป็นระยะ
- Runbook สำหรับ Database Restore และ Storage Restore
- ตรวจสอบผล Backup ไม่ใช่ดูแค่ Job Status ว่า Success

---

## 14. Monitoring และ Operational Readiness

Monitoring ควรครอบคลุม:

**Application**
- Request Rate
- Latency
- 4xx/5xx Error Rate
- Authentication Failure
- API Health

**Worker/Queue**
- Queue Depth
- Waiting/Active/Failed Jobs
- Retry Count
- Job Processing Time
- Oldest Pending Job

**Database**
- Connection Usage
- Slow Query
- CPU/Memory/Disk
- Replication Lag
- Backup/WAL Status

**Storage**
- Capacity
- Free Space
- IOPS/Latency
- Backup Status
- File Integrity/Restore Sample

**Infrastructure**
- CPU/RAM/Disk/Network
- Container Health
- TLS Certificate Expiry
- Service Availability

จัดทำ Runbook สำหรับ:

- API Down
- Worker หยุดทำงาน
- Redis Down
- PostgreSQL Failover
- NAS Full/Unavailable
- Backup Failed
- Notification Provider Failed
- Restore จาก Backup

---

## 15. Monorepo และ Repository Structure

สำหรับทีมมากกว่า 5 คน แนะนำ **Monorepo ด้วย pnpm Workspace** แต่แยก Application Build/Deploy ได้

```text
building-maintenance/
├── apps/
│   ├── web/                 # React + Vite
│   ├── api/                 # NestJS REST API
│   └── worker/              # NestJS Background Worker (แยก Process)
│
├── packages/
│   ├── api-client/          # Generated OpenAPI Client
│   ├── shared-config/       # Shared lint/tsconfig ถ้าจำเป็น
│   └── eslint-config/
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── database/
│   ├── monitoring/
│   └── scripts/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   ├── security/
│   └── deployment/
│
├── pnpm-workspace.yaml
├── package.json
├── .gitignore
└── README.md
```

ข้อสังเกต:

- `apps/worker` เป็น Deployment Process แยก แต่ไม่จำเป็นต้องเป็น Microservice แยก Domain
- Worker ควรใช้ Domain Service/Code ที่แชร์กับ API ผ่าน Package/Module ที่ออกแบบไว้
- อย่าให้ Web Import Internal Backend Code
- OpenAPI Client เป็น Contract ระหว่าง Frontend/Backend
- กำหนด CODEOWNERS หรือ Review Owner สำหรับ Module สำคัญ

### 15.1 ตัวอย่างการแบ่งทีม 8 คน

- Tech Lead / Architect: 1 คน
- Frontend Developer: 2 คน
- Backend Developer: 3 คน
- QA Engineer: 1 คน
- DevOps / Infrastructure: 1 คน

อาจมี Business Analyst หรือ Product Owner จากฝ่ายธุรกิจเพิ่มเติม หรือรวมบทบาทกับสมาชิกตามขนาดองค์กร

### 15.2 Team Working Agreement

- กำหนด Coding Standard และ Naming Convention
- ทุก Feature ต้องมี Issue/Requirement
- ใช้ Branch/PR และ Code Review
- ห้าม Commit Secret หรือไฟล์ `.env` จริง
- Migration ต้องผ่าน Review
- API Contract ต้องอัปเดต
- Unit/Integration Test ต้องผ่านก่อน Merge
- Breaking Change ต้องแจ้งทีม Frontend/Backend ที่เกี่ยวข้อง
- แต่ละ Module มี Owner ชัดเจน

---

## 16. เริ่มสร้าง Project

### 16.1 แนวคิด

**Frontend และ Backend เป็นคนละ Application** จึงไม่ใช้ `nest new` สร้างทั้งระบบ

- `nest new` ใช้สร้าง NestJS Backend
- `npm create vite` หรือ `pnpm create vite` ใช้สร้าง React Frontend
- ไม่ใช้ `npx create-react-app` สำหรับโครงการใหม่

### 16.2 ตัวอย่างสร้าง Workspace ด้วย pnpm

คำสั่งตัวอย่างต่อไปนี้เป็นจุดเริ่มต้น ต้องตรวจสอบ Node.js LTS, pnpm และ Nest CLI Version ให้เข้ากันก่อนใช้ใน Environment จริง

```bash
mkdir building-maintenance
cd building-maintenance
git init
corepack enable
pnpm init
mkdir -p apps packages
```

สร้าง `pnpm-workspace.yaml` ที่ Root:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

สร้าง Backend:

```bash
pnpm dlx @nestjs/cli new apps/api --skip-git --package-manager pnpm
```

สร้าง Frontend:

```bash
pnpm create vite apps/web --template react-ts
cd apps/web
pnpm install
cd ../..
```

หมายเหตุ: หาก CLI Version ที่ใช้อยู่ไม่รองรับการส่ง Path แบบ `apps/api` ให้รันคำสั่ง `nest new api` ภายใน `apps/` แทน และตรวจให้แน่ใจว่าไม่สร้าง Git Repository ซ้อนใน Subfolder

ติดตั้ง Frontend Libraries:

```bash
cd apps/web
pnpm add antd @tanstack/react-query react-router-dom react-hook-form zod @hookform/resolvers dayjs echarts echarts-for-react
```

ติดตั้ง Backend Libraries (เลือกตามการใช้งานจริง):

```bash
cd ../api
pnpm add @nestjs/config @nestjs/swagger class-validator class-transformer
pnpm add @prisma/client
pnpm add -D prisma
```

ติดตั้ง Queue Libraries เมื่อเริ่มใช้ BullMQ:

```bash
pnpm add @nestjs/bullmq bullmq
```

ถ้าจะเชื่อม S3-Compatible Storage ภายใน (เช่น Ceph RGW) เพิ่ม AWS SDK:

```bash
pnpm add @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
```

ถ้าใช้ NAS/NFS ผ่าน File Storage Service ไม่จำเป็นต้องติดตั้ง AWS SDK สำหรับ Storage นั้น

### 16.3 Development Servers

รัน Backend:

```bash
cd apps/api
pnpm run start:dev
```

รัน Frontend:

```bash
cd apps/web
pnpm run dev
```

Port ค่าเริ่มต้นโดยทั่วไป:

- NestJS: `http://localhost:3000` (ถ้าไม่ได้เปลี่ยนค่า)
- Vite: `http://localhost:5173` (ถ้า Port ว่างและไม่ได้เปลี่ยนค่า)

ควรกำหนดค่า API Base URL ผ่าน Environment Configuration และใช้ Vite Proxy ใน Development เพื่อลดปัญหา CORS

### 16.4 Worker Project

Worker ควรเป็น Process แยกจาก API ใน Production เพื่อแยก Resource และ Restart Policy แต่ไม่จำเป็นต้องสร้าง Business Code ซ้ำ

เลือกแนวทาง NestJS Worker Application/Bootstrap แยก โดยแชร์ Domain Modules ที่จำเป็น และกำหนด Consumer เฉพาะ Queue ที่ Worker รับผิดชอบ

---

## 17. Environment Configuration

ตัวอย่าง Environment Variable (ใช้ Placeholder เท่านั้น):

```env
NODE_ENV=development
PORT=3000

DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/building_maintenance

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=

JWT_SECRET=CHANGE_ME
JWT_EXPIRES_IN=1d

FILE_STORAGE_PROVIDER=nfs
FILE_STORAGE_ROOT=/srv/building-maintenance/files

APP_TIMEZONE=Asia/Bangkok
```

กฎ:

- `.env` จริงต้องอยู่ใน `.gitignore`
- ใช้ Secret Manager หรือวิธีจัดเก็บ Secret ตามมาตรฐาน IT
- ห้ามใส่ Password, Client Secret, API Key ลง Source Code
- อย่าส่ง Secret ไป Frontend
- แยก `.env.example` ที่ไม่มี Secret สำหรับ Developer
- แยก Configuration ตาม Development, Test, Staging และ Production

---

## 18. Roadmap การพัฒนา

### Phase 1 — Foundation & Infrastructure

- Git/Monorepo/CI
- React + Vite
- NestJS API
- PostgreSQL + Prisma
- Login / Session (บัญชีในระบบ)
- User / Role / Permission
- Building / Location Baseline
- Development/Test Environment
- Logging และ Error Handling

**ผลลัพธ์:** โครงสร้างระบบพร้อมให้ทีมทำ Feature โดยมีมาตรฐานร่วมกัน

### Phase 2 — Core Management

- Organization/Site/Building/Floor/Room
- Equipment Register
- Category/Type/Model
- Equipment Status
- Equipment Documents
- Search/Filter/Import (ตามขอบเขต)

**ผลลัพธ์:** จัดการทะเบียนอุปกรณ์และสถานที่ได้

### Phase 3 — Inspection & Maintenance

- Maintenance Plans
- Inspection Templates
- Checklist
- Schedule/Occurrences
- Assignment
- Inspection Results
- Findings/Corrective Actions
- File Upload
- Work Orders
- Repair History

**ผลลัพธ์:** ระบบตรวจสอบและติดตามงานบำรุงรักษาใช้งานได้ครบ Flow หลัก

### Phase 4 — Automation & Reporting

- Scheduler/Outbox
- Redis/BullMQ Worker
- Due/Overdue Notifications
- Email หรือช่องทางที่อนุมัติ
- Dashboard
- Reports
- Excel/PDF Export
- Audit Log

**ผลลัพธ์:** ระบบอัตโนมัติและรายงาน

### Phase 5 — Production Readiness

- Production Deployment
- Network/Firewall Review
- Backup/Restore Test
- HA/Failover ตาม RPO/RTO
- Load/Performance Test
- Security Test
- UAT
- Monitoring/Alerting
- Runbook และ Training

**ผลลัพธ์:** พร้อมเปิดใช้ภายในองค์กรตาม Acceptance Criteria

---

## 19. Performance และ Storage Estimation

จำนวนอุปกรณ์เพียงอย่างเดียวไม่พอสำหรับเลือก CPU/RAM/Storage ต้องรู้จำนวน Concurrent Users, จำนวน Inspection ต่อวัน, Query Pattern และไฟล์แนบด้วย

สูตรประเมินพื้นที่รูปภาพต่อปี:

```text
Annual Image Storage
= Equipment Count
× Inspections per Equipment per Year
× Images per Inspection
× Average Image Size
```

ตัวอย่างสมมติ:

- อุปกรณ์ 5,000 เครื่อง
- ตรวจเดือนละ 1 ครั้ง = 12 ครั้ง/ปี
- รูป 2 รูปต่อครั้ง
- รูปละ 3 MB

```text
5,000 × 12 × 2 × 3 MB
= 360,000 MB
≈ 360 GB/year (decimal approximation)
```

หากเก็บ 5 ปี ≈ 1.8 TB สำหรับรูปภาพตามสมมติฐานนี้เท่านั้น ยังไม่รวมเอกสาร รูปอื่น ไฟล์ชั่วคราว Snapshot, Replication และ Backup

ก่อนซื้อ Storage ต้องคำนวณ:

- Average และ Maximum File Size
- ไฟล์แนบต่อ Inspection
- Retention Years
- Growth Rate
- Snapshot/Replication Overhead
- Backup Copies
- Recovery Requirement

อย่าใช้ค่าตัวอย่างนี้เป็น Capacity Final โดยไม่ยืนยันข้อมูลจริง

---

## 20. ข้อกำหนดด้าน Security

- HTTPS/TLS ทุกจุดที่มีข้อมูลสำคัญ
- RBAC + Data Scope ที่ตรวจสอบบน Backend
- MFA ตามนโยบายองค์กร
- จำกัด Network Access ตาม VLAN/Firewall
- PostgreSQL/Redis/Storage ไม่เปิดตรงให้ Client
- เก็บ Secret แยกจาก Source Code
- Validate Upload ทั้ง Extension, MIME และ File Signature
- จำกัด File Size/Rate/จำนวนไฟล์
- Malware Scan ตามนโยบาย
- Private File Storage
- Audit Log สำหรับการเปลี่ยนแปลงสำคัญ
- ป้องกัน IDOR ด้วยการตรวจ Resource Ownership/Scope
- ป้องกัน SQL Injection ด้วย Parameterized Query/Prisma และห้ามต่อ SQL จาก Input โดยตรง
- ป้องกัน XSS/CSRF ตามรูปแบบ Authentication/Token Storage
- กำหนด CORS เฉพาะ Origin ที่จำเป็น
- Patch OS, Node.js, Dependencies และ Container Images
- Backup แบบเข้ารหัสและจำกัดสิทธิ์
- ทดสอบ Restore และ Incident Response

---

## 21. Acceptance Criteria เบื้องต้น

ก่อนถือว่า MVP พร้อมใช้งาน ควรทดสอบอย่างน้อย:

### Equipment

- เพิ่ม/แก้ไข/ค้นหาอุปกรณ์ได้
- Equipment Code ไม่ซ้ำภายใน Scope ที่กำหนด
- เชื่อมอุปกรณ์กับอาคาร/พื้นที่ได้ถูกต้อง
- ตรวจสอบ Permission ได้

### Inspection

- สร้าง Maintenance Plan ได้
- ระบบสร้าง Occurrence ตามกฎที่กำหนด
- Scheduler รันซ้ำแล้วไม่สร้างรายการซ้ำ
- บันทึก Checklist/Result/รูปภาพได้
- แสดง Due และ Overdue ถูกต้องตาม Time Zone
- การเลื่อน/ยกเลิก/ปิดแผนมี Audit Trail

### Work Order

- สร้างและมอบหมายงานได้
- เปลี่ยนสถานะตาม Workflow ที่อนุญาต
- เชื่อมกับ Equipment/Inspection ได้
- บันทึกผลซ่อมและไฟล์แนบได้

### Notification

- ส่งการแจ้งเตือนตาม Rule
- ป้องกัน Notification ซ้ำ
- Retry เมื่อ Provider ล้มเหลว
- ตรวจสอบ Delivery Log ได้

### Security

- ผู้ใช้ไม่มีสิทธิ์เรียก API ที่ไม่ได้รับอนุญาต
- ผู้ใช้เข้าถึงไฟล์ของ Resource ที่ไม่มีสิทธิ์ไม่ได้
- ไม่เปิดเผย Secret ผ่าน Browser/Repository/Log

### Operations

- Backup สำเร็จและ Restore ได้จริง
- มี Monitoring สำหรับ API, DB, Worker และ Storage
- มี Runbook สำหรับเหตุขัดข้องหลัก

---

## 22. ประเด็นที่ต้องตัดสินใจก่อน Detailed Design

AI/ทีมพัฒนาควรช่วยรวบรวมคำตอบจากเจ้าของระบบก่อนทำ ERD/API/Infrastructure Final:

1. ระบบเป็นขององค์กรเดียว หรือรองรับหลายบริษัท/หลาย Tenant?
2. มีกี่ Site, Building, Floor และ Location?
3. จำนวนผู้ใช้งานทั้งหมดและ Concurrent Users เท่าไร?
4. รอบตรวจมีแบบใดบ้าง และคำนวณรอบถัดไปจากกำหนดเดิมหรือวันที่ตรวจเสร็จ?
5. อนุญาตให้เลื่อนกำหนดหรือข้ามรอบตรวจได้หรือไม่ ใครอนุมัติ?
6. Checklist มีชนิดคำตอบอะไรบ้าง เช่น Pass/Fail, Numeric, Text, Multi-select, Photo?
7. Inspection ที่ Fail ต้องสร้าง Work Order อัตโนมัติหรือให้ผู้ใช้ตัดสินใจ?
8. มีการอนุมัติผลตรวจ/ปิด Work Order หรือไม่?
9. แจ้งเตือนผ่านช่องทางใด และมี SMTP/LINE/SMS Provider ที่องค์กรอนุมัติหรือยัง?
10. ต้องเชื่อม Active Directory/LDAP หรือไม่?
11. รูป/เอกสารต่อรายการมีจำนวนและขนาดเท่าไร และเก็บกี่ปี?
12. องค์กรมี NAS อยู่แล้วหรือไม่? ต้องใช้ S3-Compatible API หรือไม่?
13. RPO/RTO ที่ต้องการคือเท่าไร?
14. อนุญาตให้ใช้ Cloud ภายนอกหรือกำหนด On-premise 100%?
15. ต้อง Import ข้อมูลจาก Excel/ระบบเดิมหรือไม่?
16. ต้อง Export รายงานรูปแบบใด และต้องมี Template เฉพาะองค์กรหรือไม่?

---

## 23. คำสั่งและแนวทางให้ AI ตัวถัดไป

เมื่อใช้เอกสารนี้เป็น Context ให้ AI ทำตามหลักต่อไปนี้:

1. ใช้ Architecture baseline นี้เป็นจุดเริ่มต้น แต่ห้ามถือ Assumption ที่ยังไม่ยืนยันเป็น Requirement
2. อย่าเปลี่ยน Stack หลักโดยไม่มีเหตุผลเชิงเทคนิคหรือข้อจำกัดขององค์กร
3. คง On-premise เป็นข้อกำหนดหลัก — ไม่ใช้ Cloud (ADR-0004)
4. ห้ามแนะนำ Cloudflare R2 เป็น Storage หลักของ On-premise โดยไม่แจ้งว่าเป็น Cloud Service และต้องผ่านการอนุมัติข้อมูลก่อน
5. ใช้ PostgreSQL เป็น Source of Truth; Redis/BullMQ เป็น Queue เท่านั้น
6. แยก Maintenance Plan ออกจาก Inspection Occurrence
7. ออกแบบ Scheduler ให้ Idempotent และป้องกันรายการ/การแจ้งเตือนซ้ำ
8. พิจารณา Outbox Pattern สำหรับงานที่ต้องส่งจาก Database ไป Queue
9. แบ่ง Backend ตาม Business Domain และรักษาขอบเขต Module
10. ทุก API ต้องมี Authentication/Authorization และ Validation ที่ Backend
11. ทุกไฟล์ต้องอยู่ใน Private Storage และผ่าน File Validation
12. ใช้ UTC ใน Database และแสดงเวลาตาม `Asia/Bangkok` เว้นแต่ Requirement กำหนดอย่างอื่น
13. ใช้ Migration สำหรับ Database Change; ห้ามแก้ Production Schema ด้วยมือโดยไม่มี Migration/Change Record
14. เพิ่ม Unit/Integration/E2E Tests สำหรับ Logic สำคัญ
15. ก่อนเขียน Code จำนวนมาก ให้เริ่มจาก Requirement, Domain Model, ERD, Data Dictionary, API Contract และ Acceptance Criteria
16. หากข้อมูลไม่พอ ให้ระบุสิ่งที่ไม่ทราบและถามเฉพาะประเด็นที่มีผลต่อการออกแบบ ห้ามสร้างข้อมูลธุรกิจขึ้นเอง

### งานถัดไปที่แนะนำ

1. จัดทำ Requirement Specification และ Role/Permission Matrix
2. จัดทำ ER Diagram ฉบับละเอียด
3. จัดทำ Data Dictionary พร้อมชนิดข้อมูล, PK/FK, Unique และ Index
4. จัดทำ State Diagram สำหรับ Inspection และ Work Order
5. จัดทำ API Specification (OpenAPI)
6. จัดทำ Scheduler/Notification Rules และ Outbox Design
7. จัดทำ Deployment Diagram และ Capacity Plan จาก Concurrent Users/RPO/RTO
8. สร้าง Project Skeleton และ CI Pipeline

---

## 24. Reference Documentation

เอกสารอ้างอิงทางเทคนิคที่ควรตรวจสอบ Version ล่าสุดก่อน Implementation:

- React: https://react.dev/
- Vite: https://vite.dev/
- TypeScript: https://www.typescriptlang.org/docs/
- NestJS: https://docs.nestjs.com/
- PostgreSQL: https://www.postgresql.org/docs/
- Prisma: https://www.prisma.io/docs
- BullMQ: https://docs.bullmq.io/
- Redis: https://redis.io/docs/
- OpenAPI: https://spec.openapis.org/oas/latest.html
- Docker: https://docs.docker.com/
- Nginx: https://nginx.org/en/docs/
- Prometheus: https://prometheus.io/docs/
- Grafana: https://grafana.com/docs/
- Ceph: https://docs.ceph.com/
- Cloudflare R2 (Cloud Storage only): https://developers.cloudflare.com/r2/

> ตรวจ Compatibility, Version Support, Licensing และ Security Advisory ของทุก Dependency ก่อนล็อก Version และนำขึ้น Production
