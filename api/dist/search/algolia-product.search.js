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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AlgoliaProductSearch_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlgoliaProductSearch = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const algoliasearch_1 = __importDefault(require("algoliasearch"));
const product_names_util_1 = require("../i18n/product-names.util");
const types_1 = require("./types");
let AlgoliaProductSearch = AlgoliaProductSearch_1 = class AlgoliaProductSearch {
    config;
    log = new common_1.Logger(AlgoliaProductSearch_1.name);
    index;
    constructor(config) {
        this.config = config;
        const appId = config.get('ALGOLIA_APP_ID');
        const apiKey = config.get('ALGOLIA_SEARCH_API_KEY');
        const indexName = config.get('ALGOLIA_PRODUCTS_INDEX') ?? 'products';
        if (appId && apiKey) {
            const client = (0, algoliasearch_1.default)(appId, apiKey);
            this.index = client.initIndex(indexName);
        }
        else {
            this.index = null;
        }
    }
    isConfigured() {
        return this.index !== null;
    }
    searchableFieldsForLocale(locale) {
        const order = types_1.SEARCH_LOCALE_FALLBACK[locale] ?? types_1.SEARCH_LOCALE_FALLBACK.EN;
        return order.map((k) => `name_${k.replace(/-/g, '_')}`);
    }
    async searchProducts(query, locale, limit) {
        if (!this.index)
            return [];
        const attributesToRetrieve = [
            'id',
            'sku',
            'translations',
            'metadata',
            'price_base',
            'stock_quantity',
        ];
        const searchable = this.searchableFieldsForLocale(locale);
        try {
            const { hits } = await this.index.search(query, {
                hitsPerPage: limit,
                attributesToRetrieve,
                restrictSearchableAttributes: searchable,
            });
            return hits.map((h) => this.mapHit(h));
        }
        catch (e) {
            this.log.error(e.message);
            return [];
        }
    }
    mapHit(h) {
        const translations = h.translations && typeof h.translations === 'object' && !Array.isArray(h.translations)
            ? (0, product_names_util_1.parseJsonStringMap)(h.translations)
            : this.flattenedTranslationFields(h);
        const metadata = h.metadata && typeof h.metadata === 'object' && !Array.isArray(h.metadata)
            ? h.metadata
            : null;
        return {
            id: String(h.id ?? ''),
            sku: String(h.sku ?? ''),
            translations,
            metadata,
            priceBase: h.price_base != null ? String(h.price_base) : null,
            stockQuantity: Number(h.stock_quantity ?? 0),
        };
    }
    flattenedTranslationFields(h) {
        const out = {};
        for (const [key, val] of Object.entries(h)) {
            if (!key.startsWith('name_') || typeof val !== 'string')
                continue;
            const langKey = key.slice('name_'.length);
            if (val.trim())
                out[langKey] = val;
        }
        return out;
    }
};
exports.AlgoliaProductSearch = AlgoliaProductSearch;
exports.AlgoliaProductSearch = AlgoliaProductSearch = AlgoliaProductSearch_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AlgoliaProductSearch);
//# sourceMappingURL=algolia-product.search.js.map