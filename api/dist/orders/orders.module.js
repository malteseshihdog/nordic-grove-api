"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const klarna_module_1 = require("../klarna/klarna.module");
const notifications_module_1 = require("../notifications/notifications.module");
const order_fulfillment_service_1 = require("./order-fulfillment.service");
const orders_checkout_controller_1 = require("./orders-checkout.controller");
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [klarna_module_1.KlarnaModule, notifications_module_1.NotificationsModule],
        controllers: [orders_checkout_controller_1.OrdersCheckoutController],
        providers: [order_fulfillment_service_1.OrderFulfillmentService],
        exports: [order_fulfillment_service_1.OrderFulfillmentService],
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map