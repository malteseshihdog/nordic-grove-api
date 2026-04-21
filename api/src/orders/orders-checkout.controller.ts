import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateKlarnaCheckoutV3Dto } from '../klarna/dto/create-klarna-checkout-v3.dto';
import { KlarnaService } from '../klarna/klarna.service';
import { OrderFulfillmentService } from './order-fulfillment.service';

/**
 * Checkout routes that need both Klarna HTTP and local order persistence (API-first).
 */
@Controller('checkout')
export class OrdersCheckoutController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly klarna: KlarnaService,
    private readonly fulfillment: OrderFulfillmentService,
  ) {}

  /**
   * Klarna Checkout v3: send cart JSON to Klarna; persist `order_id` on your `Order` row.
   * Frontend renders returned `html_snippet` or redirects to `checkout_url`.
   */
  @Post('klarna/v3/order')
  async createKlarnaCheckoutV3(@Body() dto: CreateKlarnaCheckoutV3Dto) {
    const local = await this.prisma.order.findUnique({ where: { id: dto.internalOrderId } });
    if (!local) {
      throw new NotFoundException(`Order ${dto.internalOrderId} not found`);
    }
    const remote = await this.klarna.createCheckoutV3Order(dto);
    await this.fulfillment.attachKlarnaCheckoutV3(dto.internalOrderId, remote.order_id, {
      customerLocale: dto.customerLocale,
      customerEmail: dto.customerEmail,
    });
    return {
      provider: 'klarna_checkout_v3',
      order_id: remote.order_id,
      html_snippet: remote.html_snippet ?? null,
      checkout_url: remote.checkout_url ?? null,
      start_checkout_url: remote.start_checkout_url ?? null,
    };
  }
}
