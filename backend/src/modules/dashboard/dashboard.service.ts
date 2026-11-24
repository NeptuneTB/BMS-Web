import { Injectable } from '@nestjs/common';

/** ข้อมูล Dashboard */
@Injectable()
export class DashboardService {
  /** ตัวเลขสรุป: อุปกรณ์ / ครบกำหนด / เกินกำหนด / งานซ่อมค้าง */
  async summary(scope: unknown) {
    // TODO
  }

  /** ผลงานแยกตามอาคาร / ทีม / ประเภทอุปกรณ์ */
  async performanceBy(dimension: string, scope: unknown) {
    // TODO
  }

  /** แนวโน้มรายเดือน */
  async trend(metric: string, from: string, to: string) {
    // TODO
  }
}
