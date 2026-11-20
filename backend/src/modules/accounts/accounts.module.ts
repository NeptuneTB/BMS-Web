import { Module } from '@nestjs/common';
import { AccountsController } from './accounts.controller.js';
import { ProfileController } from './profile.controller.js';
import { AccountsService } from './accounts.service.js';

@Module({
  controllers: [AccountsController, ProfileController],
  providers: [AccountsService],
  exports: [AccountsService],
})
export class AccountsModule {}
