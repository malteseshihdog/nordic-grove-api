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
var SearchService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const redis_service_1 = require("../redis/redis.service");
const algolia_product_search_1 = require("./algolia-product.search");
const elasticsearch_product_search_1 = require("./elasticsearch-product.search");
const postgres_product_search_1 = require("./postgres-product.search");
let SearchService = SearchService_1 = class SearchService {
    config;
    redis;
    algolia;
    elastic;
    postgres;
    log = new common_1.Logger(SearchService_1.name);
    cacheTtl;
    constructor(config, redis, algolia, elastic, postgres) {
        this.config = config;
        this.redis = redis;
        this.algolia = algolia;
        this.elastic = elastic;
        this.postgres = postgres;
        this.cacheTtl = Number(config.get('SEARCH_CACHE_TTL_SECONDS') ?? 90);
    }
    resolveDriver() {
        const forced = this.config.get('SEARCH_DRIVER')?.toLowerCase();
        if (forced === 'algolia' || forced === 'elasticsearch' || forced === 'postgres') {
            return forced;
        }
        if (this.algolia.isConfigured())
            return 'algolia';
        if (this.elastic.isConfigured())
            return 'elasticsearch';
        return 'postgres';
    }
    async searchProducts(rawQuery, locale, limit = 12) {
        const query = rawQuery.trim();
        const driver = this.resolveDriver();
        if (!query) {
            return { driver, hits: [] };
        }
        const cacheKey = `search:${driver}:${locale}:${limit}:${query.toLowerCase()}`;
        if (this.redis.enabled()) {
            const cached = await this.redis.get(cacheKey);
            if (cached) {
                try {
                    return { driver, hits: JSON.parse(cached) };
                }
                catch {
                }
            }
        }
        let hits;
        if (driver === 'algolia') {
            hits = await this.algolia.searchProducts(query, locale, limit);
        }
        else if (driver === 'elasticsearch') {
            hits = await this.elastic.searchProducts(query, locale, limit);
        }
        else {
            hits = await this.postgres.searchProducts(query, locale, limit);
        }
        if (this.redis.enabled()) {
            await this.redis.setex(cacheKey, this.cacheTtl, JSON.stringify(hits));
        }
        this.log.debug(`search driver=${driver} q="${query}" hits=${hits.length}`);
        return { driver, hits };
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = SearchService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        redis_service_1.RedisService,
        algolia_product_search_1.AlgoliaProductSearch,
        elasticsearch_product_search_1.ElasticsearchProductSearch,
        postgres_product_search_1.PostgresProductSearch])
], SearchService);
//# sourceMappingURL=search.service.js.map