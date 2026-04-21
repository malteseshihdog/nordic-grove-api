import { Module } from '@nestjs/common';
import { CustomerNotifyService } from './customer-notify.service';

@Module({
  providers: [CustomerNotifyService],
  exports: [CustomerNotifyService],
})
export class NotificationsModule {}
