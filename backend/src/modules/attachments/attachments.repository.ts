import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { AttachmentKind, Prisma } from '../../generated/prisma/client.ts';

/** อ่าน/เขียน metadata ไฟล์แนบ ผ่าน Prisma (ตัวไฟล์อยู่บน NAS) */
@Injectable()
export class AttachmentsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByRequest(requestId: string, kind?: AttachmentKind) {
    return this.prisma.attachment.findMany({
      where: { requestId, ...(kind ? { kind } : {}) },
      orderBy: { createdAt: 'asc' },
    });
  }

  findOne(requestId: string, id: string) {
    return this.prisma.attachment.findFirst({ where: { id, requestId } });
  }

  requestExists(requestId: string) {
    return this.prisma.maintenanceRequest
      .count({ where: { id: requestId } })
      .then((n) => n > 0);
  }

  create(data: Prisma.AttachmentUncheckedCreateInput) {
    return this.prisma.attachment.create({ data });
  }

  delete(id: string) {
    return this.prisma.attachment.delete({ where: { id } });
  }
}
