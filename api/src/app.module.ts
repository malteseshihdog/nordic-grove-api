import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';
import { SearchModule } from './search/search.module';
import { HealthModule } from './health/health.module';
import { KlarnaModule } from './klarna/klarna.module';
import { OrdersModule } from './orders/orders.module';
import { VatModule } from './vat/vat.module';
import { WebhooksModule } from './webhooks/webhooks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    RedisModule,
    SearchModule,
    HealthModule,
    KlarnaModule,
    OrdersModule,
    WebhooksModule,
    VatModule,
  ],
})
export class AppModule {}
