import { ApiTags } from '@nestjs/swagger';
import { Body, Controller, Get, Param, ParseEnumPipe, Put } from '@nestjs/common';
import { ArrayMaxSize, IsArray, IsString } from 'class-validator';
import type { AuthUser } from '../../common/auth/auth-user.ts';
import { CurrentUser } from '../../common/decorators/current-user.decorator.ts';
import { RequirePermissions } from '../../common/decorators/permissions.decorator.ts';
import { Role } from '../../common/enums/role.enum.ts';
import { RolesPermissionsService } from './roles-permissions.service.ts';

class SetRolePermissionsDto {
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  permissions: string[];
}

/** สิทธิ์ตามบทบาท (Super Admin) */
@ApiTags('ตั้งค่า')
@Controller('roles-permissions')
@RequirePermissions('settings.roles')
export class RolesPermissionsController {
  constructor(private readonly service: RolesPermissionsService) {}

  @Get()
  get() {
    return this.service.get();
  }

  @Put(':role')
  set(
    @Param('role', new ParseEnumPipe(Role)) role: Role,
    @Body() dto: SetRolePermissionsDto,
    @CurrentUser() user: AuthUser,
  ) {
    return this.service.setRole(role, dto.permissions, user);
  }
}
