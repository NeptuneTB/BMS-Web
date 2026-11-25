import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.ts';
import type { Prisma, User } from '../../generated/prisma/client.ts';
import type { Role } from '../../common/enums/role.enum.ts';
import type { PublicUser } from './entities/user.entity.ts';

/** ตัดข้อมูลภายใน (hash, ตัวนับล็อกอินผิด ฯลฯ) ออกก่อนส่งให้หน้าเว็บ */
export function toPublicUser(u: User): PublicUser {
  return {
    id: u.id,
    username: u.username,
    role: u.role,
    firstName: u.firstName,
    lastName: u.lastName,
    empId: u.empId,
    jobTitle: u.jobTitle,
    company: u.company,
    avatar: u.avatar,
    active: u.active,
  };
}

/** อ่าน/เขียน บัญชีผู้ใช้ ผ่าน Prisma */
@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findMany(roles?: Role[]) {
    return this.prisma.user.findMany({
      where: roles?.length ? { role: { in: roles } } : {},
      orderBy: [{ role: 'asc' }, { username: 'asc' }],
    });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username: username.trim().toLowerCase() },
    });
  }

  create(data: Prisma.UserCreateInput) {
    return this.prisma.user.create({ data });
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return this.prisma.user.update({ where: { id }, data });
  }

  delete(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }

  /** จำนวน Super Admin ที่ใช้งานอยู่ ไม่นับบัญชี excludeId */
  countActiveSuperAdmins(excludeId: string) {
    return this.prisma.user.count({
      where: { role: 'SUPER_ADMIN', active: true, id: { not: excludeId } },
    });
  }

  /** มีรายการ Request ที่บัญชีนี้สร้างไว้ไหม */
  hasRequests(id: string) {
    return this.prisma.maintenanceRequest
      .count({ where: { createdById: id } })
      .then((n) => n > 0);
  }
}
