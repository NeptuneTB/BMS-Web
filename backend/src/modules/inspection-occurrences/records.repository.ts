import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Prisma } from '../../generated/prisma/client.ts';
import { FULL_INCLUDE } from './record.mapper.ts';

const ORDER = [
  { date: 'asc' },
  { createdAt: 'asc' },
] as const satisfies Prisma.MaintenanceRequestOrderByWithRelationInput[];

/** อ่าน/เขียน Request ผ่าน Prisma */
@Injectable()
export class RecordsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findFull(
    where: Prisma.MaintenanceRequestWhereInput,
    page?: { skip: number; take: number },
  ) {
    return this.prisma.maintenanceRequest.findMany({
      where,
      include: FULL_INCLUDE,
      // id ต่อท้ายเพื่อให้ลำดับคงที่เมื่อวันที่/เวลาสร้างซ้ำกัน (ไม่งั้นแบ่งหน้าแล้วแถวซ้ำ/หาย)
      orderBy: [...ORDER, { id: 'asc' }],
      ...page,
    });
  }

  count(where: Prisma.MaintenanceRequestWhereInput) {
    return this.prisma.maintenanceRequest.count({ where });
  }

  findOneFull(id: string) {
    return this.prisma.maintenanceRequest.findUnique({
      where: { id },
      include: FULL_INCLUDE,
    });
  }

  findWithDevice(where: Prisma.MaintenanceRequestWhereInput) {
    return this.prisma.maintenanceRequest.findMany({
      where,
      include: { device: true },
      orderBy: [...ORDER],
    });
  }

  findById(id: string) {
    return this.prisma.maintenanceRequest.findUnique({ where: { id } });
  }

  /** รายการล่าสุดที่วันที่ <= date / รายการแรกที่วันที่ > date (ใช้หา "ใกล้วันนี้ที่สุด") */
  findLastOnOrBefore(deviceId: string, date: Date) {
    return this.prisma.maintenanceRequest.findFirst({
      where: { deviceId, date: { lte: date } },
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
      include: FULL_INCLUDE,
    });
  }
  findFirstAfter(deviceId: string, date: Date) {
    return this.prisma.maintenanceRequest.findFirst({
      where: { deviceId, date: { gt: date } },
      orderBy: [...ORDER],
      include: FULL_INCLUDE,
    });
  }

  create(data: Prisma.MaintenanceRequestUncheckedCreateInput) {
    return this.prisma.maintenanceRequest.create({ data });
  }

  update(id: string, data: Prisma.MaintenanceRequestUncheckedUpdateInput) {
    return this.prisma.maintenanceRequest.update({ where: { id }, data });
  }

  /** เปลี่ยนสถานะเฉพาะเมื่อสถานะปัจจุบันตรงกับที่คาด (กันชนกับการยืนยันอัตโนมัติ / คนอื่นกดพร้อมกัน) — คืนจำนวนแถวที่เปลี่ยน */
  async updateIfStatus(
    id: string,
    expected: Prisma.MaintenanceRequestWhereInput['status'],
    data: Prisma.MaintenanceRequestUncheckedUpdateManyInput,
  ) {
    const r = await this.prisma.maintenanceRequest.updateMany({
      where: { id, status: expected },
      data,
    });
    return r.count;
  }

  delete(id: string) {
    return this.prisma.maintenanceRequest.delete({ where: { id } });
  }
}
