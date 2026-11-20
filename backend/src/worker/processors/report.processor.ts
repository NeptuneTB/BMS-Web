import { Injectable } from '@nestjs/common';

/** สร้างไฟล์รายงาน PDF / Excel — queue: QUEUES.reports */
@Injectable()
export class ReportProcessor {
  /** รับ job */
  async process(job: unknown) {
    // TODO
  }

  /** สร้าง PDF */
  async renderPdf(reportType: string, query: unknown) {
    // TODO
  }

  /** สร้าง Excel */
  async renderExcel(reportType: string, query: unknown) {
    // TODO
  }
}
