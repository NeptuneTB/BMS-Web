import { BadRequestException, Injectable } from '@nestjs/common';
import { isYmd, parseYmd } from '../../common/utils/date.util.ts';
import { RecordsService } from './records.service.ts';

/** ปฏิทินหลัก (ทุกอุปกรณ์) และปฏิทินของอุปกรณ์ */
@Injectable()
export class CalendarService {
  constructor(private readonly records: RecordsService) {}

  /** รายการทั้งเดือน (month = 1-12) */
  async getMonth(year: number, month: number, deviceId?: string) {
    if (
      !Number.isInteger(year) ||
      year < 2000 ||
      year > 2200 ||
      !Number.isInteger(month) ||
      month < 1 ||
      month > 12
    )
      throw new BadRequestException('ปี/เดือนไม่ถูกต้อง');
    const from = new Date(Date.UTC(year, month - 1, 1));
    const to = new Date(Date.UTC(year, month, 1));
    return this.records.summaries({
      date: { gte: from, lt: to },
      ...(deviceId ? { deviceId } : {}),
    });
  }

  /** รายการในวันนั้น */
  async getDay(date: string, deviceId?: string) {
    if (!isYmd(date))
      throw new BadRequestException('วันที่ต้องเป็นรูปแบบ YYYY-MM-DD');
    return this.records.summaries({
      date: parseYmd(date),
      ...(deviceId ? { deviceId } : {}),
    });
  }
}
