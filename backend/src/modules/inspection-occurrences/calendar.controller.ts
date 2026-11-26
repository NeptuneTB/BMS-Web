import { ApiTags } from '@nestjs/swagger';
import { Controller, Get, Param, Query } from '@nestjs/common';
import { CalendarService } from './calendar.service.ts';

/** ปฏิทิน (ทุกบทบาทดูได้) */
@ApiTags('Request')
@Controller('calendar')
export class CalendarController {
  constructor(private readonly service: CalendarService) {}

  /** ปฏิทินรายเดือน (?year=&month=&deviceId=) */
  @Get()
  getMonth(
    @Query('year') year: string,
    @Query('month') month: string,
    @Query('deviceId') deviceId?: string,
  ) {
    return this.service.getMonth(
      Number(year),
      Number(month),
      deviceId || undefined,
    );
  }

  /** รายการในวันนั้น */
  @Get(':date')
  getDay(@Param('date') date: string, @Query('deviceId') deviceId?: string) {
    return this.service.getDay(date, deviceId || undefined);
  }
}
