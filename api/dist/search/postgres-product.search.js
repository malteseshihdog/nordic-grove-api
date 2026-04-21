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
exports.PostgresProductSearch = void 0;
const common_1 = require("@nestjs/common");
const product_names_util_1 = require("../i18n/product-names.util");
const prisma_service_1 = require("../prisma/prisma.service");
let PostgresProductSearch = class PostgresProductSearch {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async searchProducts(query, _locale, limit) {
        const q = query.trim();
        if (!q)
            return [];
        const pattern = `${q}%`;
        const rows = await this.prisma.$queryRaw `
      SELECT id, sku, translations, metadata, price_base, stock_quantity
      FROM products
      WHERE stock_quantity > 0
        AND (
          sku ILIKE ${pattern}
          OR EXISTS (
            SELECT 1
            FROM jsonb_each_text(translations) AS kv
            WHERE kv.value ILIKE ${pattern}
          )
        )
      ORDER BY sku ASC
      LIMIT ${limit}
    `;
        return rows.map((r) => ({
            id: r.id,
            sku: r.sku,
            translations: (0, product_names_util_1.parseJsonStringMap)(r.translations),
            metadata: parseMetadata(r.metadata),
            priceBase: r.price_base != null ? String(r.price_base) : null,
            stockQuantity: r.stock_quantity,
        }));
    }
};
exports.PostgresProductSearch = PostgresProductSearch;
exports.PostgresProductSearch = PostgresProductSearch = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PostgresProductSearch);
function parseMetadata(json) {
    if (json == null || typeof json !== 'object' || Array.isArray(json))
        return null;
    return json;
}
//# sourceMappingURL=postgres-product.search.js.map