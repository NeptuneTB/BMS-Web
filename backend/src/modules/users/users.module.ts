import { Module } from '@nestjs/common';
import { SessionService } from '../auth/session.service.ts';
import { ProfileController } from './profile.controller.ts';
import { UsersController } from './users.controller.ts';
import { UsersRepository } from './users.repository.ts';
import { UsersService } from './users.service.ts';

@Module({
  controllers: [UsersController, ProfileController],
  providers: [UsersService, UsersRepository, SessionService],
  exports: [UsersService, UsersRepository],
})
export class UsersModule {}
