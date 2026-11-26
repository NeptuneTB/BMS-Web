-- CreateEnum
CREATE TYPE "RecurrenceUnit" AS ENUM ('DAY', 'WEEK', 'MONTH', 'YEAR');

-- CreateEnum
CREATE TYPE "ScheduleChangeType" AS ENUM ('POSTPONE', 'SKIP');

-- CreateEnum
CREATE TYPE "ApprovalStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "WorkOrderStatus" AS ENUM ('OPEN', 'ASSIGNED', 'IN_PROGRESS', 'ON_HOLD', 'PENDING_CLOSE_APPROVAL', 'CLOSED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "WorkOrderPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('DUE_SOON', 'OVERDUE', 'PENDING_CONFIRMATION', 'SCHEDULE_CHANGE_REQUESTED', 'SCHEDULE_CHANGE_REVIEWED', 'WORK_ORDER_ASSIGNED', 'WORK_ORDER_CLOSE_REQUESTED', 'WORK_ORDER_REVIEWED');

-- CreateEnum
CREATE TYPE "OutboxStatus" AS ENUM ('PENDING', 'DISPATCHED', 'FAILED');

-- AlterEnum
ALTER TYPE "RecordStatus" ADD VALUE 'SKIPPED';

-- AlterTable
ALTER TABLE "attachments" ADD COLUMN     "work_order_id" UUID,
ALTER COLUMN "request_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "maintenance_requests" ADD COLUMN     "planned_date" DATE,
ADD COLUMN     "recurrence_interval" INTEGER,
ADD COLUMN     "recurrence_unit" "RecurrenceUnit",
ADD COLUMN     "series_id" UUID,
ADD COLUMN     "series_seq" INTEGER,
ADD COLUMN     "series_start" DATE;

-- CreateTable
CREATE TABLE "schedule_change_requests" (
    "id" UUID NOT NULL,
    "request_id" UUID NOT NULL,
    "type" "ScheduleChangeType" NOT NULL,
    "from_date" DATE NOT NULL,
    "to_date" DATE,
    "reason" TEXT NOT NULL,
    "status" "ApprovalStatus" NOT NULL DEFAULT 'PENDING',
    "requested_by_id" UUID NOT NULL,
    "reviewed_by" TEXT,
    "reviewed_at" TIMESTAMPTZ,
    "review_note" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "schedule_change_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_orders" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "equipment_id" TEXT NOT NULL,
    "request_id" UUID,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "priority" "WorkOrderPriority" NOT NULL DEFAULT 'MEDIUM',
    "status" "WorkOrderStatus" NOT NULL DEFAULT 'OPEN',
    "assigned_to_id" UUID,
    "due_date" DATE,
    "repair_notes" TEXT NOT NULL DEFAULT '',
    "closed_by" TEXT,
    "closed_at" TIMESTAMPTZ,
    "created_by_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "work_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_order_events" (
    "id" BIGSERIAL NOT NULL,
    "work_order_id" UUID NOT NULL,
    "actor" TEXT,
    "action" TEXT NOT NULL,
    "from_status" "WorkOrderStatus",
    "to_status" "WorkOrderStatus",
    "note" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "work_order_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "type" "NotificationType" NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL DEFAULT '',
    "request_id" UUID,
    "work_order_id" UUID,
    "dedupe_key" TEXT NOT NULL,
    "read_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notification_rules" (
    "type" "NotificationType" NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "days_before" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "recipient_roles" "Role"[] DEFAULT ARRAY[]::"Role"[],
    "updated_by" TEXT,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "notification_rules_pkey" PRIMARY KEY ("type")
);

-- CreateTable
CREATE TABLE "outbox_events" (
    "id" BIGSERIAL NOT NULL,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "OutboxStatus" NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "last_error" TEXT,
    "available_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dispatched_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "outbox_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "role" "Role" NOT NULL,
    "permission" TEXT NOT NULL,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("role","permission")
);

-- CreateIndex
CREATE INDEX "schedule_change_requests_request_id_idx" ON "schedule_change_requests"("request_id");

-- CreateIndex
CREATE INDEX "schedule_change_requests_status_created_at_idx" ON "schedule_change_requests"("status", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "work_orders_code_key" ON "work_orders"("code");

-- CreateIndex
CREATE INDEX "work_orders_status_priority_idx" ON "work_orders"("status", "priority");

-- CreateIndex
CREATE INDEX "work_orders_equipment_id_created_at_idx" ON "work_orders"("equipment_id", "created_at");

-- CreateIndex
CREATE INDEX "work_orders_assigned_to_id_status_idx" ON "work_orders"("assigned_to_id", "status");

-- CreateIndex
CREATE INDEX "work_order_events_work_order_id_created_at_idx" ON "work_order_events"("work_order_id", "created_at");

-- CreateIndex
CREATE INDEX "notifications_user_id_created_at_idx" ON "notifications"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "notifications_request_id_idx" ON "notifications"("request_id");

-- CreateIndex
CREATE UNIQUE INDEX "notifications_user_id_dedupe_key_key" ON "notifications"("user_id", "dedupe_key");

-- CreateIndex
CREATE INDEX "outbox_events_status_available_at_idx" ON "outbox_events"("status", "available_at");

-- CreateIndex
CREATE INDEX "attachments_work_order_id_kind_idx" ON "attachments"("work_order_id", "kind");

-- CreateIndex
CREATE UNIQUE INDEX "maintenance_requests_series_id_series_seq_key" ON "maintenance_requests"("series_id", "series_seq");

-- AddForeignKey
ALTER TABLE "schedule_change_requests" ADD CONSTRAINT "schedule_change_requests_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "maintenance_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedule_change_requests" ADD CONSTRAINT "schedule_change_requests_requested_by_id_fkey" FOREIGN KEY ("requested_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_orders" ADD CONSTRAINT "work_orders_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_orders" ADD CONSTRAINT "work_orders_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "maintenance_requests"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_orders" ADD CONSTRAINT "work_orders_assigned_to_id_fkey" FOREIGN KEY ("assigned_to_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_orders" ADD CONSTRAINT "work_orders_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_order_events" ADD CONSTRAINT "work_order_events_work_order_id_fkey" FOREIGN KEY ("work_order_id") REFERENCES "work_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_request_id_fkey" FOREIGN KEY ("request_id") REFERENCES "maintenance_requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_work_order_id_fkey" FOREIGN KEY ("work_order_id") REFERENCES "work_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_work_order_id_fkey" FOREIGN KEY ("work_order_id") REFERENCES "work_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- ไฟล์แนบเป็นของ Request หรือ Work Order อย่างใดอย่างหนึ่งเท่านั้น
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_owner_check" CHECK (num_nonnulls("request_id", "work_order_id") = 1);

-- สิทธิ์ตั้งต้น (common/permissions/permissions.ts)
INSERT INTO "role_permissions" ("role", "permission") VALUES
  ('TECHNICIAN', 'records.edit'),
  ('ADMIN', 'records.edit'),
  ('SUPER_ADMIN', 'records.edit'),
  ('TECHNICIAN', 'records.submit'),
  ('ADMIN', 'records.approve'),
  ('SUPER_ADMIN', 'records.approve'),
  ('ADMIN', 'records.delete'),
  ('SUPER_ADMIN', 'records.delete'),
  ('ADMIN', 'records.myRequest'),
  ('SUPER_ADMIN', 'records.myRequest'),
  ('TECHNICIAN', 'schedule.request'),
  ('ADMIN', 'schedule.review'),
  ('SUPER_ADMIN', 'schedule.review'),
  ('TECHNICIAN', 'workOrders.create'),
  ('ADMIN', 'workOrders.create'),
  ('SUPER_ADMIN', 'workOrders.create'),
  ('TECHNICIAN', 'workOrders.work'),
  ('ADMIN', 'workOrders.work'),
  ('SUPER_ADMIN', 'workOrders.work'),
  ('ADMIN', 'workOrders.manage'),
  ('SUPER_ADMIN', 'workOrders.manage'),
  ('VIEWER', 'dashboard.view'),
  ('TECHNICIAN', 'dashboard.view'),
  ('ADMIN', 'dashboard.view'),
  ('SUPER_ADMIN', 'dashboard.view'),
  ('VIEWER', 'reports.export'),
  ('TECHNICIAN', 'reports.export'),
  ('ADMIN', 'reports.export'),
  ('SUPER_ADMIN', 'reports.export'),
  ('ADMIN', 'users.manageStaff'),
  ('SUPER_ADMIN', 'users.manageStaff'),
  ('SUPER_ADMIN', 'users.manageAdmins'),
  ('ADMIN', 'settings.notifications'),
  ('SUPER_ADMIN', 'settings.notifications'),
  ('SUPER_ADMIN', 'settings.roles');

-- กฎแจ้งเตือนตั้งต้น
INSERT INTO "notification_rules" ("type", "enabled", "days_before", "recipient_roles", "updated_at") VALUES
  ('DUE_SOON', true, '{7,3,1,0}', '{SUPER_ADMIN,ADMIN,TECHNICIAN,VIEWER}', now()),
  ('OVERDUE', true, '{}', '{SUPER_ADMIN,ADMIN,TECHNICIAN,VIEWER}', now()),
  ('PENDING_CONFIRMATION', true, '{}', '{SUPER_ADMIN,ADMIN}', now()),
  ('SCHEDULE_CHANGE_REQUESTED', true, '{}', '{SUPER_ADMIN,ADMIN}', now()),
  ('SCHEDULE_CHANGE_REVIEWED', true, '{}', '{}', now()),
  ('WORK_ORDER_ASSIGNED', true, '{}', '{}', now()),
  ('WORK_ORDER_CLOSE_REQUESTED', true, '{}', '{SUPER_ADMIN,ADMIN}', now()),
  ('WORK_ORDER_REVIEWED', true, '{}', '{}', now());
