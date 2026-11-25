import { ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { Role } from '../../common/enums/role.enum.ts';
import { manageableRoles } from '@bms/shared';
import { ResetPasswordDto } from './dto/change-password.dto.ts';
import { CreateUserDto } from './dto/create-user.dto.ts';
import { UpdateUserDto } from './dto/update-user.dto.ts';
import { UsersService } from './users.service.ts';

/** จัดการบัญชี (Admin: Technician / Viewer, Super Admin: ทุกบทบาท) */
@ApiTags('บัญชีผู้ใช้')
@Controller('users')
@RequirePermissions('users.manageStaff', 'users.manageAdmins')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  /** รายการบัญชี (?roles=TECHNICIAN,VIEWER) — เห็นเฉพาะบทบาทที่ตัวเองจัดการได้ */
  @Get()
  findAll(@CurrentUser() user: AuthUser, @Query('roles') roles?: string) {
    const allowed = manageableRoles(new Set(user.permissions));
    const wanted = roles
      ? roles
          .split(',')
          .filter((r): r is Role =>
            (Object.values(Role) as string[]).includes(r),
          )
      : allowed;
    return this.service.findAll(wanted.filter((r) => allowed.includes(r)));
  }

  /** ดูบัญชี */
  @Get(':id')
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    const u = await this.service.findById(id);
    if (!manageableRoles(new Set(user.permissions)).includes(u.role))
      throw new ForbiddenException('คุณไม่มีสิทธิ์ดูบัญชีนี้');
    return u;
  }

  /** เพิ่มบัญชี — คืน { id } */
  @Post()
  create(@Body() dto: CreateUserDto, @CurrentUser() user: AuthUser) {
    return this.service.create(dto, user);
  }

  /** แก้ไขบัญชี */
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.update(id, dto, user);
  }

  /** ระงับบัญชี */
  @Post(':id/suspend')
  @HttpCode(204)
  async suspend(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    await this.service.setActive(id, false, user);
  }

  /** เปิดใช้งานบัญชี */
  @Post(':id/activate')
  @HttpCode(204)
  async activate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    await this.service.setActive(id, true, user);
  }

  /** รีเซ็ตรหัสผ่าน */
  @Post(':id/reset-password')
  @HttpCode(204)
  resetPassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ResetPasswordDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.resetPassword(id, dto.newPassword, user);
  }

  /** ลบบัญชี */
  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.remove(id, user);
  }
}
