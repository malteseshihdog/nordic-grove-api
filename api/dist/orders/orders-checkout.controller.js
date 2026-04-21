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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersCheckoutController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const create_klarna_checkout_v3_dto_1 = require("../klarna/dto/create-klarna-checkout-v3.dto");
const klarna_service_1 = require("../klarna/klarna.service");
const order_fulfillment_service_1 = require("./order-fulfillment.service");
let OrdersCheckoutController = class OrdersCheckoutController {
    prisma;
    klarna;
    fulfillment;
    constructor(prisma, klarna, fulfillment) {
        this.prisma = prisma;
        this.klarna = klarna;
        this.fulfillment = fulfillment;
    }
    async createKlarnaCheckoutV3(dto) {
        const local = await this.prisma.order.findUnique({ where: { id: dto.internalOrderId } });
        if (!local) {
            throw new common_1.NotFoundException(`Order ${dto.internalOrderId} not found`);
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
};
exports.OrdersCheckoutController = OrdersCheckoutController;
__decorate([
    (0, common_1.Post)('klarna/v3/order'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_klarna_checkout_v3_dto_1.CreateKlarnaCheckoutV3Dto]),
    __metadata("design:returntype", Promise)
], OrdersCheckoutController.prototype, "createKlarnaCheckoutV3", null);
exports.OrdersCheckoutController = OrdersCheckoutController = __decorate([
    (0, common_1.Controller)('checkout'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        klarna_service_1.KlarnaService,
        order_fulfillment_service_1.OrderFulfillmentService])
], OrdersCheckoutController);
//# sourceMappingURL=orders-checkout.controller.js.map