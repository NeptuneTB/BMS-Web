import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import {
  DeviceCategory,
  FormType,
} from '../../common/enums/device-category.enum.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import { CATEGORIES } from './data/categories.data.ts';
import { FORMS } from './data/forms/index.ts';
import { serviceOptions } from './data/service-options.data.ts';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.ts';
import { EquipmentRepository } from './equipment.repository.ts';

/** อุปกรณ์ — รายการล็อกตายตัว แก้ได้แค่ Model / S/N / ตำแหน่ง */
@Injectable()
export class EquipmentService {
  constructor(
    private readonly repo: EquipmentRepository,
    private readonly audit: AuditLogsService,
  ) {}

  getCategories() {
    return CATEGORIES;
  }

  /** โครงฟอร์มตรวจสอบไฟฟ้า (std ไม่มีฟอร์ม = []) */
  getInspectionForm(formType: string) {
    if (!Object.values(FormType).includes(formType as FormType))
      throw new BadRequestException('ชนิดฟอร์มไม่ถูกต้อง');
    return FORMS[formType as keyof typeof FORMS] ?? [];
  }

  async findAll(cat?: string) {
    if (cat && !Object.values(DeviceCategory).includes(cat as DeviceCategory))
      throw new BadRequestException('หมวดอุปกรณ์ไม่ถูกต้อง');
    return this.repo.findMany(cat as DeviceCategory | undefined);
  }

  async findOne(id: string) {
    const d = await this.repo.findById(id);
    if (!d) throw new NotFoundException('ไม่พบอุปกรณ์');
    return d;
  }

  async getServiceOptions(id: string) {
    await this.findOne(id);
    return serviceOptions(id);
  }

  async update(id: string, dto: UpdateEquipmentDto, actor: AuthUser) {
    const before = await this.findOne(id);
    const data = { model: dto.model, sn: dto.sn, location: dto.location };
    const after = await this.repo.update(id, data);
    await this.audit.record({
      actor: actor.username,
      action: 'equipment.update',
      entityType: 'equipment',
      entityId: id,
      detail: {
        before: {
          model: before.model,
          sn: before.sn,
          location: before.location,
        },
        after: data,
      },
    });
    return after;
  }
}
