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
exports.SearchController = void 0;
const common_1 = require("@nestjs/common");
const types_1 = require("./types");
const search_service_1 = require("./search.service");
let SearchController = class SearchController {
    search;
    constructor(search) {
        this.search = search;
    }
    async products(q = '', localeRaw = 'sv', limit = 12) {
        const safeLocale = (0, types_1.normalizeSearchLocale)(localeRaw) ?? 'SV';
        const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 50);
        const { driver, hits } = await this.search.searchProducts(q, safeLocale, safeLimit);
        return { driver, locale: safeLocale, count: hits.length, hits };
    }
};
exports.SearchController = SearchController;
__decorate([
    (0, common_1.Get)('products'),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('locale')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], SearchController.prototype, "products", null);
exports.SearchController = SearchController = __decorate([
    (0, common_1.Controller)('search'),
    __metadata("design:paramtypes", [search_service_1.SearchService])
], SearchController);
//# sourceMappingURL=search.controller.js.map