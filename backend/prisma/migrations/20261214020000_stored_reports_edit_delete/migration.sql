-- DropIndex
DROP INDEX "stored_reports_cat_report_date_format_version_key";

-- AlterTable
ALTER TABLE "stored_reports" DROP COLUMN "report_date",
DROP COLUMN "version",
ADD COLUMN     "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;

