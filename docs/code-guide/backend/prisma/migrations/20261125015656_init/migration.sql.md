# `backend/prisma/migrations/20261125015656_init/migration.sql`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/prisma/migrations/20261125015656_init/`](README.md) · ไฟล์จริง: [`backend/prisma/migrations/20261125015656_init/migration.sql`](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql) · 148 บรรทัด

## ไฟล์นี้ทำอะไร

คำสั่ง SQL ชุดแรกที่สร้างฐานข้อมูล: enum บทบาท/หมวด/สถานะ, ตาราง users, equipment, requests, attachments, audit_logs

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| CREATE TYPE: `Role` | [2](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L2) | CreateEnum |
| CREATE TYPE: `DeviceCategory` | [5](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L5) | CreateEnum |
| CREATE TYPE: `FormType` | [8](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L8) | CreateEnum |
| CREATE TYPE: `RecordStatus` | [11](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L11) | CreateEnum |
| CREATE TYPE: `AttachmentKind` | [14](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L14) | CreateEnum |
| CREATE TABLE: `users` | [17](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L17) | CreateTable |
| CREATE TABLE: `audit_logs` | [39](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L39) | CreateTable |
| CREATE TABLE: `equipment` | [53](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L53) | CreateTable |
| CREATE TABLE: `maintenance_requests` | [70](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L70) | CreateTable |
| CREATE TABLE: `attachments` | [93](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L93) | CreateTable |
| ALTER TABLE: `maintenance_requests` | [139](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L139) | AddForeignKey |
| ALTER TABLE: `maintenance_requests` | [142](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L142) | AddForeignKey |
| ALTER TABLE: `attachments` | [145](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L145) | AddForeignKey |
| ALTER TABLE: `attachments` | [148](../../../../../../backend/prisma/migrations/20261125015656_init/migration.sql#L148) | AddForeignKey |
