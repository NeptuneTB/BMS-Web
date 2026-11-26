import { ApiTags } from '@nestjs/swagger';
import { Controller, Get } from '@nestjs/common';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { DashboardService } from './dashboard.service.ts';

/** ภาพรวมระบบ */
@ApiTags('Dashboard')
@Controller('dashboard')
@RequirePermissions('dashboard.view')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get()
  summary() {
    return this.service.summary();
  }
}
