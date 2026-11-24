import { Injectable } from '@nestjs/common';

/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) */
@Injectable()
export class ReportsService {
  /** Inspection Due / Overdue */
  async inspectionDueOverdue(query: unknown) {
    // TODO
  }

  /** Inspection Completion Rate */
  async completionRate(query: unknown) {
    // TODO
  }

  /** Failed Inspection / Findings */
  async failedFindings(query: unknown) {
    // TODO
  }

  /** Open Work Orders */
  async openWorkOrders(query: unknown) {
    // TODO
  }

  /** Repair History */
  async repairHistory(query: unknown) {
    // TODO
  }

  /** Maintenance Cost */
  async maintenanceCost(query: unknown) {
    // TODO
  }

  /** สั่งสร้างไฟล์รายงาน (เข้าคิว) */
  async requestExport(type: string, format: string, query: unknown, actorId: string) {
    // TODO
  }

  /** สถานะงาน export */
  async getExportStatus(jobId: string) {
    // TODO
  }

  /** ดาวน์โหลดไฟล์รายงาน */
  async downloadExport(jobId: string) {
    // TODO
  }
}
