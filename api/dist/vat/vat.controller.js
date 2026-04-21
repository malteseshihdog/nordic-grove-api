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
exports.VatController = void 0;
const common_1 = require("@nestjs/common");
const validate_vat_dto_1 = require("./dto/validate-vat.dto");
const vies_vat_service_1 = require("./vies-vat.service");
let VatController = class VatController {
    vies;
    constructor(vies) {
        this.vies = vies;
    }
    async validate(body) {
        return this.vies.validateVat(body.country_code, body.vat_number);
    }
};
exports.VatController = VatController;
__decorate([
    (0, common_1.Post)('validate'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [validate_vat_dto_1.ValidateVatDto]),
    __metadata("design:returntype", Promise)
], VatController.prototype, "validate", null);
exports.VatController = VatController = __decorate([
    (0, common_1.Controller)('vat'),
    __metadata("design:paramtypes", [vies_vat_service_1.ViesVatService])
], VatController);
//# sourceMappingURL=vat.controller.js.map