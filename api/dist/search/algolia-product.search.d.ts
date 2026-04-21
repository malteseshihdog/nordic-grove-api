import { ConfigService } from '@nestjs/config';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';
export declare class AlgoliaProductSearch implements ProductSearchPort {
    private readonly config;
    private readonly log;
    private readonly index;
    constructor(config: ConfigService);
    isConfigured(): boolean;
    private searchableFieldsForLocale;
    searchProducts(query: string, locale: SearchLocale, limit: number): Promise<ProductSearchHit[]>;
    private mapHit;
    private flattenedTranslationFields;
}
