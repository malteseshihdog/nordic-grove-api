import { ConfigService } from '@nestjs/config';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';
export declare class ElasticsearchProductSearch implements ProductSearchPort {
    private readonly config;
    private readonly log;
    private readonly client;
    private readonly indexName;
    constructor(config: ConfigService);
    isConfigured(): boolean;
    searchProducts(query: string, locale: SearchLocale, limit: number): Promise<ProductSearchHit[]>;
}
