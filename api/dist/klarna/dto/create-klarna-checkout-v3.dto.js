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
exports.CreateKlarnaCheckoutV3Dto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const create_payment_session_dto_1 = require("./create-payment-session.dto");
class CreateKlarnaCheckoutV3Dto {
    internalOrderId;
    customerLocale;
    customerEmail;
    purchase_country;
    purchase_currency;
    locale;
    order_amount;
    order_tax_amount;
    order_lines;
    merchant_urls;
    attachment;
}
exports.CreateKlarnaCheckoutV3Dto = CreateKlarnaCheckoutV3Dto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "internalOrderId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "customerLocale", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "customerEmail", void 0);
__decorate([
    (0, class_validator_1.IsISO31661Alpha2)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "purchase_country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "purchase_currency", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKlarnaCheckoutV3Dto.prototype, "locale", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateKlarnaCheckoutV3Dto.prototype, "order_amount", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateKlarnaCheckoutV3Dto.prototype, "order_tax_amount", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_payment_session_dto_1.KlarnaOrderLineDto),
    __metadata("design:type", Array)
], CreateKlarnaCheckoutV3Dto.prototype, "order_lines", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => create_payment_session_dto_1.KlarnaMerchantUrlsDto),
    __metadata("design:type", create_payment_session_dto_1.KlarnaMerchantUrlsDto)
], CreateKlarnaCheckoutV3Dto.prototype, "merchant_urls", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateKlarnaCheckoutV3Dto.prototype, "attachment", void 0);
//# sourceMappingURL=create-klarna-checkout-v3.dto.js.map