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
var ElasticsearchProductSearch_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ElasticsearchProductSearch = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const elasticsearch_1 = require("@elastic/elasticsearch");
const product_names_util_1 = require("../i18n/product-names.util");
const types_1 = require("./types");
let ElasticsearchProductSearch = ElasticsearchProductSearch_1 = class ElasticsearchProductSearch {
    config;
    log = new common_1.Logger(ElasticsearchProductSearch_1.name);
    client;
    indexName;
    constructor(config) {
        this.config = config;
        const node = config.get('ELASTICSEARCH_URL');
        const apiKey = config.get('ELASTICSEARCH_API_KEY');
        this.indexName = config.get('ELASTICSEARCH_PRODUCTS_INDEX') ?? 'products';
        if (node) {
            this.client = apiKey
                ? new elasticsearch_1.Client({ node, auth: { apiKey } })
                : new elasticsearch_1.Client({ node });
        }
        else {
            this.client = null;
        }
    }
    isConfigured() {
        return this.client !== null;
    }
    async searchProducts(query, locale, limit) {
        if (!this.client)
            return [];
        const langs = types_1.SEARCH_LOCALE_FALLBACK[locale] ?? types_1.SEARCH_LOCALE_FALLBACK.EN;
        const should = langs.map((lang) => {
            const field = `translations.${lang}`;
            return { match_bool_prefix: { [field]: { query, boost: lang === langs[0] ? 2.5 : 1 } } };
        });
        should.push({ prefix: { sku: { value: query.toLowerCase(), boost: 1.2 } } });
        try {
            const res = await this.client.search({
                index: this.indexName,
                size: limit,
                query: {
                    bool: {
                        should,
                        minimum_should_match: query.trim() ? 1 : 0,
                    },
                },
                _source: ['id', 'sku', 'translations', 'metadata', 'price_base', 'stock_quantity'],
            });
            const hits = res.hits.hits;
            return hits
                .map((h) => h._source)
                .filter(Boolean)
                .map((s) => ({
                id: String(s.id),
                sku: String(s.sku),
                translations: (0, product_names_util_1.parseJsonStringMap)(s.translations),
                metadata: s.metadata && typeof s.metadata === 'object' && !Array.isArray(s.metadata)
                    ? s.metadata
                    : null,
                priceBase: s.price_base != null ? String(s.price_base) : null,
                stockQuantity: Number(s.stock_quantity ?? 0),
            }));
        }
        catch (e) {
            this.log.error(e.message);
            return [];
        }
    }
};
exports.ElasticsearchProductSearch = ElasticsearchProductSearch;
exports.ElasticsearchProductSearch = ElasticsearchProductSearch = ElasticsearchProductSearch_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], ElasticsearchProductSearch);
//# sourceMappingURL=elasticsearch-product.search.js.map