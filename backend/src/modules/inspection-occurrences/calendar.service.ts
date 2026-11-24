import { Injectable } from '@nestjs/common';

/** ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์ */
@Injectable()
export class CalendarService {
  /** วันที่ในเดือนที่มีงาน (ป้าย "มีการตรวจสอบ") */
  async getMonth(year: number, month: number, deviceId?: string) {
    // TODO
  }

  /** รายการในวันนั้น (Request / อุปกรณ์ / Model, S/N) */
  async getDay(date: string, deviceId?: string) {
    // TODO
  }
}
