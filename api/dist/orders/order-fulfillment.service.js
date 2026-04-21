"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var OrderFulfillmentService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderFulfillmentService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const customer_notify_service_1 = require("../notifications/customer-notify.service");
const prisma_service_1 = require("../prisma/prisma.service");
const klarna_service_1 = require("../klarna/klarna.service");
let OrderFulfillmentService = OrderFulfillmentService_1 = class OrderFulfillmentService {
    prisma;
    klarna;
    notify;
    log = new common_1.Logger(OrderFulfillmentService_1.name);
    constructor(prisma, klarna, notify) {
        this.prisma = prisma;
        this.klarna = klarna;
        this.notify = notify;
    }
    async attachKlarnaCheckoutV3(internalOrderId, klarnaOrderId, patch) {
        await this.prisma.order.update({
            where: { id: internalOrderId },
            data: {
                klarnaOrderId,
                ...(patch.customerLocale ? { customerLocale: patch.customerLocale } : {}),
                ...(patch.customerEmail ? { customerEmail: patch.customerEmail } : {}),
            },
        });
    }
    async syncFromKlarnaPush(klarnaOrderId) {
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
                data: { status: client_1.OrderStatus.PAID },
            });
            this.log.log(`Order ${order.id} marked PAID from Klarna`);
            return;
        }
        if (status === 'checkout_incomplete') {
            this.log.debug(`Klarna ${klarnaOrderId} still checkout_incomplete`);
        }
    }
    async handlePostnordDispatch(input) {
        const order = await this.prisma.order.findFirst({
            where: {
                OR: [{ id: input.orderReference }, { externalId: input.orderReference }],
            },
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order not found: ${input.orderReference}`);
        }
        await this.prisma.order.update({
            where: { id: order.id },
            data: {
                trackingNumber: input.trackingNumber,
                shippingCarrier: 'postnord',
            },
        });
        await this.notify.notifyShipmentDispatched({ ...order, trackingNumber: input.trackingNumber }, input.trackingNumber);
    }
};
exports.OrderFulfillmentService = OrderFulfillmentService;
exports.OrderFulfillmentService = OrderFulfillmentService = OrderFulfillmentService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        klarna_service_1.KlarnaService,
        customer_notify_service_1.CustomerNotifyService])
], OrderFulfillmentService);
//# sourceMappingURL=order-fulfillment.service.js.map