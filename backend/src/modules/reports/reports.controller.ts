import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ReportsService } from './reports.service.ts';
import { PaginationDto } from '../../common/dto/pagination.dto.ts';

/** รายงาน + Export PDF/Excel (สร้างผ่าน worker) — /reports */
@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  /** ข้อมูลรายงานตามชนิด */
  @Get(':type')
  getReport(@Param('type') type: string, @Query() query: PaginationDto) {
    // TODO
  }

  /** Export PDF / Excel */
  @Post(':type/export')
  requestExport(@Param('type') type: string, @Query('format') format: string) {
    // TODO
  }

  /** สถานะ export */
  @Get('exports/:jobId')
  getExportStatus(@Param('jobId') jobId: string) {
    // TODO
  }

  /** ดาวน์โหลด */
  @Get('exports/:jobId/download')
  downloadExport(@Param('jobId') jobId: string) {
    // TODO
  }
}
