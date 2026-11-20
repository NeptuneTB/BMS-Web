import { Controller, Get, Param, Query } from '@nestjs/common';
import { CalendarService } from './calendar.service.js';

/** ปฏิทิน */
@Controller('calendar')
export class CalendarController {
  constructor(private readonly service: CalendarService) {}

  /** ปฏิทินรายเดือน */
  @Get()
  getMonth(@Query('year') year: string, @Query('month') month: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }

  /** ป๊อปอัพรายละเอียดวัน */
  @Get(':date')
  getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string) {
    // TODO
  }
}
