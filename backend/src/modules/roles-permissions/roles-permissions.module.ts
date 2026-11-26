import { Global, Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service.ts';
import { RolesPermissionsController } from './roles-permissions.controller.ts';
import { RolesPermissionsService } from './roles-permissions.service.ts';

/** สิทธิ์ตามบทบาท — PermissionsService ใช้ได้ทุกโมดูล (global) */
@Global()
@Module({
  controllers: [RolesPermissionsController],
  providers: [PermissionsService, RolesPermissionsService],
  exports: [PermissionsService],
})
export class RolesPermissionsModule {}
