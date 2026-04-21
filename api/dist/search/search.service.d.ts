import { ConfigService } from '@nestjs/config';
import { RedisService } from '../redis/redis.service';
import { AlgoliaProductSearch } from './algolia-product.search';
import { ElasticsearchProductSearch } from './elasticsearch-product.search';
import { PostgresProductSearch } from './postgres-product.search';
import type { ProductSearchHit, SearchLocale } from './types';
type DriverKind = 'algolia' | 'elasticsearch' | 'postgres';
export declare class SearchService {
    private readonly config;
    private readonly redis;
    private readonly algolia;
    private readonly elastic;
    private readonly postgres;
    private readonly log;
    private readonly cacheTtl;
    constructor(config: ConfigService, redis: RedisService, algolia: AlgoliaProductSearch, elastic: ElasticsearchProductSearch, postgres: PostgresProductSearch);
    private resolveDriver;
    searchProducts(rawQuery: string, locale: SearchLocale, limit?: number): Promise<{
        driver: DriverKind;
        hits: ProductSearchHit[];
    }>;
}
export {};
