"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CustomerNotifyService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerNotifyService = void 0;
const common_1 = require("@nestjs/common");
let CustomerNotifyService = CustomerNotifyService_1 = class CustomerNotifyService {
    log = new common_1.Logger(CustomerNotifyService_1.name);
    async notifyShipmentDispatched(order, trackingNumber) {
        const locale = (order.customerLocale || 'sv-SE').toLowerCase();
        const messages = this.pickShipmentMessage(locale, trackingNumber, order.id);
        if (order.customerEmail) {
            this.log.log(`[email → ${order.customerEmail}] ${messages.subject} — ${messages.body}`);
        }
        else {
            this.log.warn(`Order ${order.id}: no customer_email; skip email`);
        }
        if (order.pushSubscription) {
            this.log.log(`[push] ${messages.pushTitle} — ${messages.pushBody}`);
        }
    }
    pickShipmentMessage(locale, tracking, orderId) {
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
};
exports.CustomerNotifyService = CustomerNotifyService;
exports.CustomerNotifyService = CustomerNotifyService = CustomerNotifyService_1 = __decorate([
    (0, common_1.Injectable)()
], CustomerNotifyService);
//# sourceMappingURL=customer-notify.service.js.map