import { Body, Controller, Get, Headers, HttpCode, Post, Query, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OrderFulfillmentService } from '../orders/order-fulfillment.service';
import { PostnordWebhookDto } from './dto/postnord-webhook.dto';

@Controller('webhooks')
export class WebhooksController {
  constructor(
    private readonly fulfillment: OrderFulfillmentService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Klarna Checkout v3 push — Klarna calls your `merchant_urls.push` with `order_id`.
   * Syncs payment state into Postgres (no WooCommerce / Shopware plugins).
   */
  @Post('klarna/push')
  @HttpCode(200)
  async klarnaPush(
    @Body() body: Record<string, string>,
    @Query('order_id') orderIdQuery?: string,
  ) {
    const orderId = orderIdQuery || body?.order_id || (body as { orderId?: string })?.orderId;
    if (!orderId) {
      return { ok: false, reason: 'missing_order_id' };
    }
    await this.fulfillment.syncFromKlarnaPush(orderId);
    return { ok: true };
  }

  @Get('klarna/push')
  @HttpCode(200)
  async klarnaPushGet(@Query('order_id') orderId?: string) {
    if (!orderId) return { ok: false, reason: 'missing_order_id' };
    await this.fulfillment.syncFromKlarnaPush(orderId);
    return { ok: true };
  }

  /**
   * PostNord (API-first): shipment left warehouse — update order + email/push in customer locale.
   * Set POSTNORD_WEBHOOK_BEARER and send `Authorization: Bearer <token>`.
   */
  @Post('postnord')
  @HttpCode(200)
  async postnord(
    @Body() body: PostnordWebhookDto,
    @Headers('authorization') auth?: string,
  ) {
    const expected = this.config.get<string>('POSTNORD_WEBHOOK_BEARER');
    if (expected) {
      const ok = auth === `Bearer ${expected}`;
      if (!ok) throw new UnauthorizedException();
    }
    await this.fulfillment.handlePostnordDispatch({
      orderReference: body.order_reference,
      trackingNumber: body.tracking_number,
      eventType: body.event_type,
    });
    return { ok: true };
  }
}
