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
var KlarnaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.KlarnaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let KlarnaService = KlarnaService_1 = class KlarnaService {
    config;
    log = new common_1.Logger(KlarnaService_1.name);
    constructor(config) {
        this.config = config;
    }
    authHeader() {
        const uid = this.config.get('KLARNA_UID');
        const secret = this.config.get('KLARNA_PASSWORD');
        if (!uid || !secret) {
            throw new common_1.ServiceUnavailableException('Klarna credentials are not configured');
        }
        const token = Buffer.from(`${uid}:${secret}`, 'utf8').toString('base64');
        return `Basic ${token}`;
    }
    baseUrl() {
        return (this.config.get('KLARNA_API_BASE')?.replace(/\/$/, '') ??
            'https://api.playground.klarna.com');
    }
    defaultMerchantUrls() {
        const terms = this.config.get('KLARNA_URL_TERMS');
        const checkout = this.config.get('KLARNA_URL_CHECKOUT');
        const confirmation = this.config.get('KLARNA_URL_CONFIRMATION');
        const push = this.config.get('KLARNA_URL_PUSH');
        const out = {};
        if (terms)
            out.terms = terms;
        if (checkout)
            out.checkout = checkout;
        if (confirmation)
            out.confirmation = confirmation;
        if (push)
            out.push = push;
        return out;
    }
    async createPaymentSession(dto) {
        const url = `${this.baseUrl()}/payments/v1/sessions`;
        const merchant_urls = { ...this.defaultMerchantUrls(), ...dto.merchant_urls };
        const body = {
            purchase_country: dto.purchase_country.toUpperCase(),
            purchase_currency: dto.purchase_currency,
            locale: dto.locale,
            order_amount: dto.order_amount,
            order_tax_amount: dto.order_tax_amount,
            order_lines: dto.order_lines,
            merchant_urls,
        };
        if (dto.attachment)
            body.attachment = dto.attachment;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                Authorization: this.authHeader(),
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        const text = await res.text();
        if (!res.ok) {
            this.log.warn(`Klarna session failed ${res.status}: ${text.slice(0, 500)}`);
            throw new common_1.BadGatewayException({
                message: 'Klarna session could not be created',
                status: res.status,
                detail: safeJson(text),
            });
        }
        const data = JSON.parse(text);
        if (!data.session_id || !data.client_token) {
            this.log.error('Klarna response missing session_id or client_token');
            throw new common_1.ServiceUnavailableException('Unexpected Klarna response');
        }
        return data;
    }
    async createCheckoutV3Order(dto) {
        const url = `${this.baseUrl()}/checkout/v3/orders`;
        const merchant_urls = { ...this.defaultMerchantUrls(), ...dto.merchant_urls };
        const body = {
            purchase_country: dto.purchase_country.toUpperCase(),
            purchase_currency: dto.purchase_currency,
            locale: dto.locale,
            order_amount: dto.order_amount,
            order_tax_amount: dto.order_tax_amount,
            order_lines: dto.order_lines,
            merchant_urls,
            merchant_reference1: dto.internalOrderId,
        };
        if (dto.attachment)
            body.attachment = dto.attachment;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                Authorization: this.authHeader(),
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });
        const text = await res.text();
        if (!res.ok) {
            this.log.warn(`Klarna Checkout v3 create failed ${res.status}: ${text.slice(0, 500)}`);
            throw new common_1.BadGatewayException({
                message: 'Klarna Checkout v3 order could not be created',
                status: res.status,
                detail: safeJson(text),
            });
        }
        const data = JSON.parse(text);
        if (!data.order_id) {
            this.log.error('Klarna Checkout v3 response missing order_id');
            throw new common_1.ServiceUnavailableException('Unexpected Klarna Checkout v3 response');
        }
        return data;
    }
    async getCheckoutV3Order(klarnaOrderId) {
        const url = `${this.baseUrl()}/checkout/v3/orders/${encodeURIComponent(klarnaOrderId)}`;
        const res = await fetch(url, {
            method: 'GET',
            headers: { Authorization: this.authHeader() },
        });
        const text = await res.text();
        if (!res.ok) {
            this.log.warn(`Klarna Checkout v3 read failed ${res.status}: ${text.slice(0, 400)}`);
            throw new common_1.BadGatewayException({ message: 'Klarna order read failed', status: res.status });
        }
        return JSON.parse(text);
    }
};
exports.KlarnaService = KlarnaService;
exports.KlarnaService = KlarnaService = KlarnaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], KlarnaService);
function safeJson(text) {
    try {
        return JSON.parse(text);
    }
    catch {
        return text;
    }
}
//# sourceMappingURL=klarna.service.js.map