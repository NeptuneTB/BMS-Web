import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { NotificationType } from '../../common/enums/notification-type.enum.ts';
import { PrismaService } from '../../database/prisma.service.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import type { UpdateNotificationRuleDto } from './dto/notification-rule.dto.ts';
import { RULE_META } from './notification-rules.meta.ts';

/** กฎแจ้งเตือน (Settings) — หนึ่งแถวต่อชนิด ใส่ค่าตั้งต้นไว้ใน migration */
@Injectable()
export class NotificationRulesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditLogsService,
  ) {}

  async list() {
    const rows = await this.prisma.notificationRule.findMany();
    const byType = new Map(rows.map((r) => [r.type, r]));
    return Object.values(NotificationType).map((type) => {
      const r = byType.get(type);
      return {
        type,
        ...RULE_META[type],
        enabled: r?.enabled ?? false,
        daysBefore: r?.daysBefore ?? [],
        recipientRoles: r?.recipientRoles ?? [],
        updatedBy: r?.updatedBy ?? null,
        updatedAt: r?.updatedAt.getTime() ?? null,
      };
    });
  }

  /** กฎของชนิดนี้ (null = ไม่มีแถว = ปิด) */
  get(type: NotificationType) {
    return this.prisma.notificationRule.findUnique({ where: { type } });
  }

  async update(type: string, dto: UpdateNotificationRuleDto, actor: AuthUser) {
    if (!(Object.values(NotificationType) as string[]).includes(type))
      throw new NotFoundException('ไม่พบกฎแจ้งเตือน');
    const t = type as NotificationType;
    const meta = RULE_META[t];
    if (dto.daysBefore && !meta.days)
      throw new BadRequestException('กฎนี้ตั้งจำนวนวันล่วงหน้าไม่ได้');
    if (dto.recipientRoles && !meta.roles)
      throw new BadRequestException('กฎนี้ส่งถึงผู้เกี่ยวข้องโดยตรง ตั้งบทบาทผู้รับไม่ได้');
    if (meta.days && dto.daysBefore?.length === 0)
      throw new BadRequestException('ต้องมีจำนวนวันล่วงหน้าอย่างน้อย 1 ค่า');
    const data = {
      ...(dto.enabled !== undefined ? { enabled: dto.enabled } : {}),
      ...(dto.daysBefore
        ? { daysBefore: [...dto.daysBefore].sort((a, b) => b - a) }
        : {}),
      ...(dto.recipientRoles ? { recipientRoles: dto.recipientRoles } : {}),
      updatedBy: actor.username,
    };
    await this.prisma.notificationRule.upsert({
      where: { type: t },
      update: data,
      create: { type: t, enabled: true, ...data },
    });
    await this.audit.record({
      actor: actor.username,
      action: 'notification-rule.update',
      entityType: 'notification-rule',
      entityId: t,
      detail: { ...dto },
    });
    return (await this.list()).find((r) => r.type === t);
  }
}
