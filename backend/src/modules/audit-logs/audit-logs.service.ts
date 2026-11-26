import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';

/** บันทึกการใช้งาน (ใครทำอะไรเมื่อไร) — การบันทึกพลาดจะไม่ทำให้งานหลักล้ม */
@Injectable()
export class AuditLogsService {
  private readonly logger = new Logger('Audit');
  constructor(private readonly prisma: PrismaService) {}

  async record(entry: {
    actor: string | null;
    action: string;
    entityType: string;
    entityId?: string | null;
    detail?: object;
    ip?: string | null;
  }) {
    try {
      await this.prisma.auditLog.create({
        data: {
          ...entry,
          entityId: entry.entityId ?? null,
          ip: entry.ip ?? null,
        },
      });
    } catch (e) {
      this.logger.error(`บันทึก audit ไม่สำเร็จ: ${String(e)}`);
    }
  }
}
