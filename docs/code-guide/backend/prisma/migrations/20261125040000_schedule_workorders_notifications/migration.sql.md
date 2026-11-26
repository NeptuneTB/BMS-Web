# `backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql`

[หน้ารวม](../../../../README.md) · [โฟลเดอร์ `backend/prisma/migrations/20261125040000_schedule_workorders_notifications/`](README.md) · ไฟล์จริง: [`backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql`](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql) · 265 บรรทัด

## ไฟล์นี้ทำอะไร

คำสั่ง SQL ชุดที่สอง: คอลัมน์รอบตรวจ, ตาราง schedule_changes, work_orders (+ ประวัติ), notifications, notification_rules (พร้อมค่าตั้งต้น), outbox_events, role_permissions (พร้อมสิทธิ์ตั้งต้น)

## ส่วนประกอบในไฟล์

| ส่วน | บรรทัด | คำอธิบาย |
|---|---|---|
| CREATE TYPE: `RecurrenceUnit` | [2](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L2) | CreateEnum |
| CREATE TYPE: `ScheduleChangeType` | [5](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L5) | CreateEnum |
| CREATE TYPE: `ApprovalStatus` | [8](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L8) | CreateEnum |
| CREATE TYPE: `WorkOrderStatus` | [11](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L11) | CreateEnum |
| CREATE TYPE: `WorkOrderPriority` | [14](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L14) | CreateEnum |
| CREATE TYPE: `NotificationType` | [17](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L17) | CreateEnum |
| CREATE TYPE: `OutboxStatus` | [20](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L20) | CreateEnum |
| ALTER TABLE: `attachments` | [26](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L26) | AlterTable |
| ALTER TABLE: `maintenance_requests` | [30](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L30) | AlterTable |
| CREATE TABLE: `schedule_change_requests` | [38](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L38) | CreateTable |
| CREATE TABLE: `work_orders` | [56](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L56) | CreateTable |
| CREATE TABLE: `work_order_events` | [78](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L78) | CreateTable |
| CREATE TABLE: `notifications` | [92](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L92) | CreateTable |
| CREATE TABLE: `notification_rules` | [108](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L108) | CreateTable |
| CREATE TABLE: `outbox_events` | [120](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L120) | CreateTable |
| CREATE TABLE: `role_permissions` | [135](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L135) | CreateTable |
| ALTER TABLE: `schedule_change_requests` | [182](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L182) | AddForeignKey |
| ALTER TABLE: `schedule_change_requests` | [185](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L185) | AddForeignKey |
| ALTER TABLE: `work_orders` | [188](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L188) | AddForeignKey |
| ALTER TABLE: `work_orders` | [191](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L191) | AddForeignKey |
| ALTER TABLE: `work_orders` | [194](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L194) | AddForeignKey |
| ALTER TABLE: `work_orders` | [197](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L197) | AddForeignKey |
| ALTER TABLE: `work_order_events` | [200](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L200) | AddForeignKey |
| ALTER TABLE: `notifications` | [203](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L203) | AddForeignKey |
| ALTER TABLE: `notifications` | [206](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L206) | AddForeignKey |
| ALTER TABLE: `notifications` | [209](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L209) | AddForeignKey |
| ALTER TABLE: `attachments` | [212](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L212) | AddForeignKey |
| ALTER TABLE: `attachments` | [216](../../../../../../backend/prisma/migrations/20261125040000_schedule_workorders_notifications/migration.sql#L216) | ไฟล์แนบเป็นของ Request หรือ Work Order อย่างใดอย่างหนึ่งเท่านั้น |
