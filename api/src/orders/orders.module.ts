import { Module } from '@nestjs/common';
import { KlarnaModule } from '../klarna/klarna.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { OrderFulfillmentService } from './order-fulfillment.service';
import { OrdersCheckoutController } from './orders-checkout.controller';

@Module({
  imports: [KlarnaModule, NotificationsModule],
  controllers: [OrdersCheckoutController],
  providers: [OrderFulfillmentService],
  exports: [OrderFulfillmentService],
})
export class OrdersModule {}
