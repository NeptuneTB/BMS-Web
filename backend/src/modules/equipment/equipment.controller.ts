import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';
import { EquipmentService } from './equipment.service.ts';

/** อุปกรณ์และหมวด (ทุกบทบาทดูได้ — แก้ไขได้เฉพาะ Technician ขึ้นไป) */
@ApiTags('อุปกรณ์')
@Controller('equipment')
export class EquipmentController {
  constructor(private readonly service: EquipmentService) {}

  /** หมวดอุปกรณ์ */
  @Get('categories')
  getCategories() {
    return this.service.getCategories();
  }

  /** โครงฟอร์มตรวจสอบไฟฟ้า */
  @Get('forms/:formType')
  getInspectionForm(@Param('formType') formType: string) {
    return this.service.getInspectionForm(formType);
  }

  /** รายการอุปกรณ์ (?cat=ups) */
  @Get()
  findAll(@Query('cat') cat?: string) {
    return this.service.findAll(cat);
  }

  /** อุปกรณ์ 1 ตัว */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  /** ตัวเลือก Service */
  @Get(':id/services')
  getServiceOptions(@Param('id') id: string) {
    return this.service.getServiceOptions(id);
  }

  /** แก้ไข Model / S/N / ตำแหน่ง */
  @Patch(':id')
  @RequirePermissions('records.edit')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateEquipmentDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.update(id, dto, user);
  }
}
