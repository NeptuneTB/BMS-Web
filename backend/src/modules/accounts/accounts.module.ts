import { Module } from '@nestjs/common';
import { AccountsController } from './accounts.controller.ts';
import { ProfileController } from './profile.controller.ts';
import { AccountsService } from './accounts.service.ts';

@Module({
  controllers: [AccountsController, ProfileController],
  providers: [AccountsService],
  exports: [AccountsService],
})
export class AccountsModule {}
