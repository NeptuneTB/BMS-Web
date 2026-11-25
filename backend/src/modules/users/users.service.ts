import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { Role } from '../../common/enums/role.enum.ts';
import { manageableRoles } from '../../common/permissions/permissions.ts';
import {
  hashPassword,
  verifyPassword,
} from '../../common/utils/password.util.ts';
import { appConfig } from '../../config/app.config.ts';
import type { User } from '../../generated/prisma/client.ts';
import { AuditLogsService } from '../audit-logs/audit-logs.service.ts';
import type { CreateUserDto } from './dto/create-user.dto.ts';
import type { UpdateProfileDto, UpdateUserDto } from './dto/update-user.dto.ts';
import { toPublicUser, UsersRepository } from './users.repository.ts';

const AVATAR_MAX_BYTES = 300 * 1024;

/** จัดการบัญชีผู้ใช้ทั้งหมด */
@Injectable()
export class UsersService {
  constructor(
    private readonly repo: UsersRepository,
    private readonly audit: AuditLogsService,
  ) {}

  /** รายการบัญชี (กรองตามบทบาทได้) */
  async findAll(roles?: Role[]) {
    return (await this.repo.findMany(roles)).map(toPublicUser);
  }

  async findById(id: string) {
    return toPublicUser(await this.get(id));
  }

  /** เพิ่มบัญชี */
  async create(dto: CreateUserDto, actor: AuthUser) {
    this.assertCanManage(actor, dto.role);
    this.assertPasswordPolicy(dto.password);
    const username = dto.username.toLowerCase();
    if (await this.repo.findByUsername(username))
      throw new ConflictException('Username นี้ถูกใช้แล้ว');
    const u = await this.repo.create({
      username,
      passwordHash: await hashPassword(dto.password),
      role: dto.role,
      firstName: dto.firstName ?? '',
      lastName: dto.lastName ?? '',
      empId: dto.empId ?? '',
      jobTitle: dto.jobTitle ?? '',
      company: dto.company ?? '',
    });
    await this.audit.record({
      actor: actor.username,
      action: 'user.create',
      entityType: 'user',
      entityId: u.id,
      detail: { username, role: u.role },
    });
    return { id: u.id };
  }

  /** แก้ไขบัญชี */
  async update(id: string, dto: UpdateUserDto, actor: AuthUser) {
    const u = await this.get(id);
    this.assertCanManage(actor, u.role);
    if (dto.role && dto.role !== u.role) this.assertCanManage(actor, dto.role);
    if (
      id === actor.id &&
      (dto.active === false || (dto.role && dto.role !== u.role))
    )
      throw new BadRequestException('เปลี่ยนบทบาทหรือระงับบัญชีของตัวเองไม่ได้');
    const data: Partial<User> = { ...dto };
    if (dto.username) {
      data.username = dto.username.toLowerCase();
      if (
        data.username !== u.username &&
        (await this.repo.findByUsername(data.username))
      )
        throw new ConflictException('Username นี้ถูกใช้แล้ว');
    }
    await this.assertSuperAdminRemains(u, {
      role: dto.role ?? u.role,
      active: dto.active ?? u.active,
    });
    // ระงับ / เปลี่ยนบทบาท → ตัด session เดิมทันที
    const revoke =
      (dto.active === false && u.active) || (dto.role && dto.role !== u.role);
    const updated = await this.repo.update(id, {
      ...data,
      ...(revoke ? { tokenVersion: { increment: 1 } } : {}),
    });
    await this.audit.record({
      actor: actor.username,
      action: 'user.update',
      entityType: 'user',
      entityId: id,
      detail: { changes: Object.keys(dto) },
    });
    return toPublicUser(updated);
  }

  /** ระงับ / เปิดใช้งานบัญชี */
  async setActive(id: string, active: boolean, actor: AuthUser) {
    return this.update(id, { active }, actor);
  }

  /** ลบบัญชี (ห้ามลบตัวเอง / Super Admin คนสุดท้าย) */
  async remove(id: string, actor: AuthUser) {
    const u = await this.get(id);
    this.assertCanManage(actor, u.role);
    if (id === actor.id) throw new BadRequestException('ลบบัญชีของตัวเองไม่ได้');
    await this.assertSuperAdminRemains(u, null);
    if (await this.repo.hasRequests(id))
      throw new ConflictException(
        'บัญชีนี้มีรายการ Request ที่สร้างไว้ ลบไม่ได้ — ให้ระงับบัญชีแทน',
      );
    await this.repo.delete(id);
    await this.audit.record({
      actor: actor.username,
      action: 'user.delete',
      entityType: 'user',
      entityId: id,
      detail: { username: u.username },
    });
  }

  /** Admin รีเซ็ตรหัสผ่าน (ตัด session เดิมของบัญชีนั้น) */
  async resetPassword(id: string, newPassword: string, actor: AuthUser) {
    const u = await this.get(id);
    this.assertCanManage(actor, u.role);
    this.assertPasswordPolicy(newPassword);
    await this.repo.update(id, {
      passwordHash: await hashPassword(newPassword),
      tokenVersion: { increment: 1 },
      failedLogins: 0,
      lockedUntil: null,
    });
    await this.audit.record({
      actor: actor.username,
      action: 'user.reset-password',
      entityType: 'user',
      entityId: id,
    });
  }

  /** ผู้ใช้เปลี่ยนรหัสผ่านตัวเอง — คืน tokenVersion ใหม่ให้ออก cookie ใหม่ */
  async changePassword(
    userId: string,
    oldPassword: string,
    newPassword: string,
  ) {
    const u = await this.get(userId);
    if (!(await verifyPassword(oldPassword, u.passwordHash)))
      throw new BadRequestException('รหัสผ่านปัจจุบันไม่ถูกต้อง');
    this.assertPasswordPolicy(newPassword);
    const updated = await this.repo.update(userId, {
      passwordHash: await hashPassword(newPassword),
      tokenVersion: { increment: 1 },
    });
    await this.audit.record({
      actor: u.username,
      action: 'user.change-password',
      entityType: 'user',
      entityId: userId,
    });
    return updated;
  }

  /** แก้ไขโปรไฟล์ตัวเอง */
  async updateProfile(userId: string, dto: UpdateProfileDto) {
    return toPublicUser(await this.repo.update(userId, { ...dto }));
  }

  /** รูปโปรไฟล์ — หน้าเว็บย่อรูปแล้ว (~320px) เก็บเป็น data URL */
  async updateAvatar(
    userId: string,
    file: { buffer: Buffer; mimetype: string; size: number } | undefined,
  ) {
    if (!file) throw new BadRequestException('ไม่พบไฟล์รูป');
    if (!/^image\/(jpeg|png|webp)$/.test(file.mimetype))
      throw new BadRequestException('รองรับเฉพาะรูป JPEG / PNG / WebP');
    if (file.size > AVATAR_MAX_BYTES)
      throw new BadRequestException('รูปโปรไฟล์ต้องไม่เกิน 300 KB');
    const avatar = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
    return toPublicUser(await this.repo.update(userId, { avatar }));
  }

  /** ตรวจนโยบายรหัสผ่าน */
  assertPasswordPolicy(pw: string) {
    if (typeof pw !== 'string' || pw.length < appConfig.passwordMinLength)
      throw new BadRequestException(
        `รหัสผ่านต้องยาวอย่างน้อย ${appConfig.passwordMinLength} ตัวอักษร`,
      );
  }

  /** กันไม่ให้ Super Admin ที่ใช้งานอยู่เหลือ 0 คน (next = null คือกำลังลบ) */
  async assertSuperAdminRemains(
    u: User,
    next: { role: Role; active: boolean } | null,
  ) {
    const wasSuper = u.role === Role.SuperAdmin && u.active;
    const willSuper = !!next && next.role === Role.SuperAdmin && next.active;
    if (
      wasSuper &&
      !willSuper &&
      (await this.repo.countActiveSuperAdmins(u.id)) === 0
    ) {
      throw new BadRequestException('ต้องมี Super Admin (ใช้งานอยู่) อย่างน้อย 1 บัญชี');
    }
  }

  /** Admin จัดการได้แค่ Technician / Viewer — บัญชี Admin / Super Admin ต้องเป็น Super Admin */
  assertCanManage(actor: AuthUser, targetRole: Role) {
    if (!manageableRoles(new Set(actor.permissions)).includes(targetRole))
      throw new ForbiddenException('คุณไม่มีสิทธิ์จัดการบัญชีบทบาทนี้');
  }

  private async get(id: string) {
    const u = await this.repo.findById(id);
    if (!u) throw new NotFoundException('ไม่พบบัญชี');
    return u;
  }
}
