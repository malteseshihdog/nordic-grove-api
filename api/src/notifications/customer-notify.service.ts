import { Injectable, Logger } from '@nestjs/common';
import type { Order } from '@prisma/client';

/**
 * API-first notifications (wire SES/Resend + Web Push here; no storefront plugins).
 */
@Injectable()
export class CustomerNotifyService {
  private readonly log = new Logger(CustomerNotifyService.name);

  async notifyShipmentDispatched(order: Order, trackingNumber: string): Promise<void> {
    const locale = (order.customerLocale || 'sv-SE').toLowerCase();
    const messages = this.pickShipmentMessage(locale, trackingNumber, order.id);

    if (order.customerEmail) {
      this.log.log(`[email → ${order.customerEmail}] ${messages.subject} — ${messages.body}`);
    } else {
      this.log.warn(`Order ${order.id}: no customer_email; skip email`);
    }

    if (order.pushSubscription) {
      this.log.log(`[push] ${messages.pushTitle} — ${messages.pushBody}`);
    }
  }

  private pickShipmentMessage(locale: string, tracking: string, orderId: string) {
    if (locale.startsWith('sv')) {
      return {
        subject: 'Din order har lämnat vårt lager',
        body: `Order ${orderId}: spårnummer ${tracking} (PostNord).`,
        pushTitle: 'Leverans på väg',
        pushBody: `Spårning: ${tracking}`,
      };
    }
    if (locale.startsWith('ar') || locale.includes('ckb')) {
      return {
        subject: 'طلبك غادر مستودعنا',
        body: `الطلب ${orderId}: رقم التتبع ${tracking} (PostNord).`,
        pushTitle: 'الشحنة في الطريق',
        pushBody: `التتبع: ${tracking}`,
      };
    }
    return {
      subject: 'Your order has left our warehouse',
      body: `Order ${orderId}: tracking ${tracking} (PostNord).`,
      pushTitle: 'Shipment on the way',
      pushBody: `Track: ${tracking}`,
    };
  }
}
