-- DropIndex
DROP INDEX "stored_reports_report_date_cat_idx";

-- CreateIndex
CREATE INDEX "stored_reports_cat_created_at_idx" ON "stored_reports"("cat", "created_at");

