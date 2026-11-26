import { ApiProduces, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Param, Query, StreamableFile } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Matches } from 'class-validator';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import type { ReportFormat } from './report.types.ts';
import { ReportsService } from './reports.service.ts';

class FormatQuery {
  @IsIn(['pdf', 'xlsx'], { message: 'format ต้องเป็น pdf หรือ xlsx' })
  format: ReportFormat;
}
class MonthlyQuery extends FormatQuery {
  @Type(() => Number) @IsInt() year: number;
  @Type(() => Number) @IsInt() month: number;
}
class RangeQuery extends FormatQuery {
  @IsOptional() @Matches(/^\d{4}-\d{2}-\d{2}$/) from?: string;
  @IsOptional() @Matches(/^\d{4}-\d{2}-\d{2}$/) to?: string;
}

/** ออกรายงาน PDF / Excel */
@ApiTags('รายงาน')
@Controller('reports')
@RequirePermissions('reports.export')
@ApiProduces(
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
)
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  /** สรุปงานประจำเดือน ?year=&month=&format=pdf|xlsx */
  @Get('monthly')
  async monthly(@Query() q: MonthlyQuery, @CurrentUser() user: AuthUser) {
    const report = await this.service.monthly(q.year, q.month, user);
    return this.file(await this.service.render(report, q.format, user));
  }

  /** ประวัติบำรุงรักษาของอุปกรณ์ ?from=&to=&format= */
  @Get('equipment/:deviceId')
  async equipment(
    @Param('deviceId') deviceId: string,
    @Query() q: RangeQuery,
    @CurrentUser() user: AuthUser,
  ) {
    const report = await this.service.equipmentHistory(deviceId, q.from, q.to, user);
    return this.file(await this.service.render(report, q.format, user));
  }

  private file(f: { body: Buffer; fileName: string; type: string }) {
    return new StreamableFile(f.body, {
      type: f.type,
      length: f.body.length,
      disposition: `attachment; filename="report"; filename*=UTF-8''${encodeURIComponent(f.fileName)}`,
    });
  }
}
