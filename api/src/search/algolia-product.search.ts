import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import algoliasearch, { SearchIndex } from 'algoliasearch';
import { parseJsonStringMap } from '../i18n/product-names.util';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';
import { SEARCH_LOCALE_FALLBACK } from './types';

@Injectable()
export class AlgoliaProductSearch implements ProductSearchPort {
  private readonly log = new Logger(AlgoliaProductSearch.name);
  private readonly index: SearchIndex | null;

  constructor(private readonly config: ConfigService) {
    const appId = config.get<string>('ALGOLIA_APP_ID');
    const apiKey = config.get<string>('ALGOLIA_SEARCH_API_KEY');
    const indexName = config.get<string>('ALGOLIA_PRODUCTS_INDEX') ?? 'products';
    if (appId && apiKey) {
      const client = algoliasearch(appId, apiKey);
      this.index = client.initIndex(indexName);
    } else {
      this.index = null;
    }
  }

  isConfigured(): boolean {
    return this.index !== null;
  }

  private searchableFieldsForLocale(locale: SearchLocale): string[] {
    const order = SEARCH_LOCALE_FALLBACK[locale] ?? SEARCH_LOCALE_FALLBACK.EN;
    return order.map((k) => `name_${k.replace(/-/g, '_')}`);
  }

  async searchProducts(
    query: string,
    locale: SearchLocale,
    limit: number,
  ): Promise<ProductSearchHit[]> {
    if (!this.index) return [];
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
      const { hits } = await this.index.search<Record<string, unknown>>(query, {
        hitsPerPage: limit,
        attributesToRetrieve,
        restrictSearchableAttributes: searchable,
      });
      return hits.map((h) => this.mapHit(h));
    } catch (e) {
      this.log.error((e as Error).message);
      return [];
    }
  }

  private mapHit(h: Record<string, unknown>): ProductSearchHit {
    const translations =
      h.translations && typeof h.translations === 'object' && !Array.isArray(h.translations)
        ? parseJsonStringMap(h.translations)
        : this.flattenedTranslationFields(h);

    const metadata =
      h.metadata && typeof h.metadata === 'object' && !Array.isArray(h.metadata)
        ? (h.metadata as Record<string, unknown>)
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

  private flattenedTranslationFields(h: Record<string, unknown>): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [key, val] of Object.entries(h)) {
      if (!key.startsWith('name_') || typeof val !== 'string') continue;
      const langKey = key.slice('name_'.length);
      if (val.trim()) out[langKey] = val;
    }
    return out;
  }
}
