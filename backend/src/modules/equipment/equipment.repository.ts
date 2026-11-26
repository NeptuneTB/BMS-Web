import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Equipment as EquipmentRow } from '../../generated/prisma/client.ts';
import type { Equipment } from './entities/equipment.entity.ts';

/** แปลงแถวในฐานข้อมูลเป็นรูปแบบที่หน้าเว็บใช้ (Device) */
export function toDevice(r: EquipmentRow): Equipment {
  return {
    id: r.id,
    cat: r.cat,
    name: r.name,
    ...(r.tag ? { tag: r.tag } : {}),
    form: r.form,
    hasDetail: r.hasDetail,
    model: r.model,
    sn: r.sn,
    location: r.location,
  };
}

/** อ่าน/เขียน อุปกรณ์ ผ่าน Prisma */
@Injectable()
export class EquipmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findMany(cat?: Equipment['cat']) {
    const rows = await this.prisma.equipment.findMany({
      where: cat ? { cat } : {},
      orderBy: { sortOrder: 'asc' },
    });
    return rows.map(toDevice);
  }

  async findById(id: string) {
    const r = await this.prisma.equipment.findUnique({ where: { id } });
    return r ? toDevice(r) : null;
  }

  async update(
    id: string,
    data: Partial<Pick<Equipment, 'model' | 'sn' | 'location'>>,
  ) {
    return toDevice(
      await this.prisma.equipment.update({ where: { id }, data }),
    );
  }
}
