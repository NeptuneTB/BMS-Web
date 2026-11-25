# ERD

> สร้างจาก `backend/prisma/schema.prisma` ด้วย `npm run docs:db -w backend` — ห้ามแก้ไฟล์นี้ด้วยมือ

ตารางและความสัมพันธ์ (แสดงเฉพาะ PK / FK / Unique — คอลัมน์ทั้งหมดดู `data-dictionary.md`)

```mermaid
erDiagram
    users {
        uuid id PK
        text username UK
    }
    audit_logs {
        bigint id PK
    }
    equipment {
        text id PK
    }
    maintenance_requests {
        uuid id PK
        text device_id FK
        uuid created_by_id FK
    }
    schedule_change_requests {
        uuid id PK
        uuid request_id FK
        uuid requested_by_id FK
    }
    work_orders {
        uuid id PK
        text code UK
        text equipment_id FK
        uuid request_id FK
        uuid assigned_to_id FK
        uuid created_by_id FK
    }
    work_order_events {
        bigint id PK
        uuid work_order_id FK
    }
    notifications {
        uuid id PK
        uuid user_id FK
        uuid request_id FK
        uuid work_order_id FK
    }
    notification_rules {
        enum_NotificationType type PK
    }
    outbox_events {
        bigint id PK
    }
    role_permissions {
        enum_Role role PK
        text permission PK
    }
    attachments {
        uuid id PK
        uuid request_id FK
        uuid work_order_id FK
        text storage_key UK
        uuid uploaded_by_id FK
    }
    equipment ||--o{ maintenance_requests : "device_id"
    users ||--o{ maintenance_requests : "created_by_id"
    maintenance_requests ||--o{ schedule_change_requests : "request_id"
    users ||--o{ schedule_change_requests : "requested_by_id"
    equipment ||--o{ work_orders : "equipment_id"
    maintenance_requests |o--o{ work_orders : "request_id"
    users |o--o{ work_orders : "assigned_to_id"
    users ||--o{ work_orders : "created_by_id"
    work_orders ||--o{ work_order_events : "work_order_id"
    users ||--o{ notifications : "user_id"
    maintenance_requests |o--o{ notifications : "request_id"
    work_orders |o--o{ notifications : "work_order_id"
    maintenance_requests |o--o{ attachments : "request_id"
    work_orders |o--o{ attachments : "work_order_id"
    users ||--o{ attachments : "uploaded_by_id"
```

## ข้อกำหนดที่อยู่ใน migration (ไม่แสดงใน Prisma schema)

- `attachments`: CHECK ให้มี `request_id` หรือ `work_order_id` อย่างใดอย่างหนึ่งเท่านั้น (ไฟล์แนบเป็นของ Request หรือ Work Order)
- `role_permissions` / `notification_rules`: ใส่ค่าตั้งต้นใน migration `schedule_workorders_notifications`
