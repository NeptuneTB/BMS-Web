import { Module } from '@nestjs/common';
import { RolesPermissionsController } from './roles-permissions.controller.ts';
import { RolesPermissionsService } from './roles-permissions.service.ts';
import { RolesPermissionsRepository } from './roles-permissions.repository.ts';

@Module({
  controllers: [RolesPermissionsController],
  providers: [RolesPermissionsService, RolesPermissionsRepository],
  exports: [RolesPermissionsService],
})
export class RolesPermissionsModule {}
