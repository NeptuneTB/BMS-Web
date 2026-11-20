import { Module } from '@nestjs/common';
import { RolesPermissionsController } from './roles-permissions.controller.js';
import { RolesPermissionsService } from './roles-permissions.service.js';
import { RolesPermissionsRepository } from './roles-permissions.repository.js';

@Module({
  controllers: [RolesPermissionsController],
  providers: [RolesPermissionsService, RolesPermissionsRepository],
  exports: [RolesPermissionsService],
})
export class RolesPermissionsModule {}
