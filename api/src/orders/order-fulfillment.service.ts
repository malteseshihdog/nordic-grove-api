import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { CustomerNotifyService } from '../notifications/customer-notify.service';
import { PrismaService } from '../prisma/prisma.service';
import { KlarnaService } from '../klarna/klarna.service';

@Injectable()
export class OrderFulfillmentService {
  private readonly log = new Logger(OrderFulfillmentService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly klarna: KlarnaService,
    private readonly notify: CustomerNotifyService,
  ) {}

  async attachKlarnaCheckoutV3(
    internalOrderId: string,
    klarnaOrderId: string,
    patch: { customerLocale?: string; customerEmail?: string },
  ) {
    await this.prisma.order.update({
      where: { id: internalOrderId },
      data: {
        klarnaOrderId,
        ...(patch.customerLocale ? { customerLocale: patch.customerLocale } : {}),
        ...(patch.customerEmail ? { customerEmail: patch.customerEmail } : {}),
      },
    });
  }

  /**
   * Klarna Checkout push: pull authoritative order state from Klarna v3 and mirror to Postgres.
   */
  async syncFromKlarnaPush(klarnaOrderId: string): Promise<void> {
    const remote = await this.klarna.getCheckoutV3Order(klarnaOrderId);
    const status = String(remote.status ?? '');
    const order = await this.prisma.order.findFirst({
      where: { klarnaOrderId },
    });
    if (!order) {
      this.log.warn(`No local order for Klarna order_id=${klarnaOrderId}`);
      return;
    }

    if (status === 'checkout_complete') {
      await this.prisma.order.update({
        where: { id: order.id },
        data: { status: OrderStatus.PAID },
      });
      this.log.log(`Order ${order.id} marked PAID from Klarna`);
      return;
    }

    if (status === 'checkout_incomplete') {
      this.log.debug(`Klarna ${klarnaOrderId} still checkout_incomplete`);
    }
  }

  /**
   * PostNord (or compatible) outbound scan — update tracking and notify in the customer’s locale.
   */
  async handlePostnordDispatch(input: {
    orderReference: string;
    trackingNumber: string;
    eventType?: string;
  }): Promise<void> {
    const order = await this.prisma.order.findFirst({
      where: {
        OR: [{ id: input.orderReference }, { externalId: input.orderReference }],
      },
    });
    if (!order) {
      throw new NotFoundException(`Order not found: ${input.orderReference}`);
    }

    await this.prisma.order.update({
      where: { id: order.id },
      data: {
        trackingNumber: input.trackingNumber,
        shippingCarrier: 'postnord',
      },
    });

    await this.notify.notifyShipmentDispatched(
      { ...order, trackingNumber: input.trackingNumber },
      input.trackingNumber,
    );
  }
}
