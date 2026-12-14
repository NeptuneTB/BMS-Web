-- CreateEnum
CREATE TYPE "StoredReportFormat" AS ENUM ('pdf', 'xlsx');

-- CreateTable
CREATE TABLE "stored_reports" (
    "id" UUID NOT NULL,
    "cat" "DeviceCategory" NOT NULL,
    "report_date" DATE NOT NULL,
    "format" "StoredReportFormat" NOT NULL,
    "version" INTEGER NOT NULL,
    "original_name" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "size_bytes" INTEGER NOT NULL,
    "storage_key" TEXT NOT NULL,
    "checksum_sha256" TEXT NOT NULL,
    "uploaded_by_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stored_reports_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "stored_reports_storage_key_key" ON "stored_reports"("storage_key");

-- CreateIndex
CREATE INDEX "stored_reports_report_date_cat_idx" ON "stored_reports"("report_date", "cat");

-- CreateIndex
CREATE UNIQUE INDEX "stored_reports_cat_report_date_format_version_key" ON "stored_reports"("cat", "report_date", "format", "version");

-- AddForeignKey
ALTER TABLE "stored_reports" ADD CONSTRAINT "stored_reports_uploaded_by_id_fkey" FOREIGN KEY ("uploaded_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Default permission for uploading reports (packages/shared/src/permissions.ts)
INSERT INTO "role_permissions" ("role", "permission") VALUES
  ('TECHNICIAN', 'reports.store'),
  ('ADMIN', 'reports.store'),
  ('SUPER_ADMIN', 'reports.store');
