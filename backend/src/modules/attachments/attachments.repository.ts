import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { AttachmentKind, Prisma } from '../../generated/prisma/client.ts';

/** เจ้าของไฟล์แนบ: Request หรือ Work Order */
export type AttachmentOwner = { type: 'request' | 'work-order'; id: string };

const ownerWhere = (o: AttachmentOwner): Prisma.AttachmentWhereInput =>
  o.type === 'request' ? { requestId: o.id } : { workOrderId: o.id };

/** อ่าน/เขียน metadata ไฟล์แนบ ผ่าน Prisma (ตัวไฟล์อยู่บน NAS) */
@Injectable()
export class AttachmentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByOwner(owner: AttachmentOwner, kind?: AttachmentKind) {
    return this.prisma.attachment.findMany({
      where: { ...ownerWhere(owner), ...(kind ? { kind } : {}) },
      orderBy: { createdAt: 'asc' },
    });
  }

  findOne(owner: AttachmentOwner, id: string) {
    return this.prisma.attachment.findFirst({
      where: { id, ...ownerWhere(owner) },
    });
  }

  /** Request: มีอยู่ไหม / Work Order: ผู้เกี่ยวข้อง (null = ไม่พบ) */
  async findOwner(owner: AttachmentOwner) {
    if (owner.type === 'request') {
      const n = await this.prisma.maintenanceRequest.count({
        where: { id: owner.id },
      });
      return n ? { assignedToId: null, createdById: null } : null;
    }
    return this.prisma.workOrder.findUnique({
      where: { id: owner.id },
      select: { assignedToId: true, createdById: true },
    });
  }

  create(data: Prisma.AttachmentUncheckedCreateInput) {
    return this.prisma.attachment.create({ data });
  }

  delete(id: string) {
    return this.prisma.attachment.delete({ where: { id } });
  }
}
