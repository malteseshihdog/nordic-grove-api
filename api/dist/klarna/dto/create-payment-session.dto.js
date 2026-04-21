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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePaymentSessionDto = exports.KlarnaMerchantUrlsDto = exports.KlarnaOrderLineDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class KlarnaOrderLineDto {
    name;
    quantity;
    unit_price;
    tax_rate;
    total_amount;
    total_tax_amount;
}
exports.KlarnaOrderLineDto = KlarnaOrderLineDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], KlarnaOrderLineDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], KlarnaOrderLineDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], KlarnaOrderLineDto.prototype, "unit_price", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], KlarnaOrderLineDto.prototype, "tax_rate", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], KlarnaOrderLineDto.prototype, "total_amount", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], KlarnaOrderLineDto.prototype, "total_tax_amount", void 0);
class KlarnaMerchantUrlsDto {
    terms;
    checkout;
    confirmation;
    push;
}
exports.KlarnaMerchantUrlsDto = KlarnaMerchantUrlsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_tld: false }),
    __metadata("design:type", String)
], KlarnaMerchantUrlsDto.prototype, "terms", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_tld: false }),
    __metadata("design:type", String)
], KlarnaMerchantUrlsDto.prototype, "checkout", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_tld: false }),
    __metadata("design:type", String)
], KlarnaMerchantUrlsDto.prototype, "confirmation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_tld: false }),
    __metadata("design:type", String)
], KlarnaMerchantUrlsDto.prototype, "push", void 0);
class CreatePaymentSessionDto {
    purchase_country;
    purchase_currency;
    locale;
    order_amount;
    order_tax_amount;
    order_lines;
    merchant_urls;
    attachment;
}
exports.CreatePaymentSessionDto = CreatePaymentSessionDto;
__decorate([
    (0, class_validator_1.IsISO31661Alpha2)(),
    __metadata("design:type", String)
], CreatePaymentSessionDto.prototype, "purchase_country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentSessionDto.prototype, "purchase_currency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentSessionDto.prototype, "locale", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreatePaymentSessionDto.prototype, "order_amount", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreatePaymentSessionDto.prototype, "order_tax_amount", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => KlarnaOrderLineDto),
    __metadata("design:type", Array)
], CreatePaymentSessionDto.prototype, "order_lines", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => KlarnaMerchantUrlsDto),
    __metadata("design:type", KlarnaMerchantUrlsDto)
], CreatePaymentSessionDto.prototype, "merchant_urls", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreatePaymentSessionDto.prototype, "attachment", void 0);
//# sourceMappingURL=create-payment-session.dto.js.map