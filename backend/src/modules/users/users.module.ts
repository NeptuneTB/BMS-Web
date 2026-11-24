import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.ts';
import { ProfileController } from './profile.controller.ts';
import { UsersService } from './users.service.ts';

@Module({
  controllers: [UsersController, ProfileController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
