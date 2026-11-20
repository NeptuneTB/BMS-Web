import { Controller, Get, Param, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';

/** ข้อมูล Dashboard — /dashboard */
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  /** ตัวเลขสรุป */
  @Get('summary')
  summary() {
    // TODO
  }

  /** ผลงานแยกตามมิติ */
  @Get('performance/:dimension')
  performanceBy(@Param('dimension') dimension: string) {
    // TODO
  }

  /** แนวโน้ม */
  @Get('trend/:metric')
  trend(@Param('metric') metric: string, @Query('from') from: string, @Query('to') to: string) {
    // TODO
  }
}
