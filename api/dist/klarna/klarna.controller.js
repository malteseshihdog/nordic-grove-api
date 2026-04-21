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
exports.KlarnaController = void 0;
const common_1 = require("@nestjs/common");
const create_payment_session_dto_1 = require("./dto/create-payment-session.dto");
const klarna_service_1 = require("./klarna.service");
let KlarnaController = class KlarnaController {
    klarna;
    constructor(klarna) {
        this.klarna = klarna;
    }
    async createKlarnaSession(body) {
        const session = await this.klarna.createPaymentSession(body);
        return {
            provider: 'klarna',
            session_id: session.session_id,
            client_token: session.client_token,
            payment_method_categories: session.payment_method_categories ?? null,
        };
    }
};
exports.KlarnaController = KlarnaController;
__decorate([
    (0, common_1.Post)('klarna/session'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_payment_session_dto_1.CreatePaymentSessionDto]),
    __metadata("design:returntype", Promise)
], KlarnaController.prototype, "createKlarnaSession", null);
exports.KlarnaController = KlarnaController = __decorate([
    (0, common_1.Controller)('checkout'),
    __metadata("design:paramtypes", [klarna_service_1.KlarnaService])
], KlarnaController);
//# sourceMappingURL=klarna.controller.js.map