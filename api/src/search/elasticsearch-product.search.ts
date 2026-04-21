import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from '@elastic/elasticsearch';
import { parseJsonStringMap } from '../i18n/product-names.util';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';
import { SEARCH_LOCALE_FALLBACK } from './types';

@Injectable()
export class ElasticsearchProductSearch implements ProductSearchPort {
  private readonly log = new Logger(ElasticsearchProductSearch.name);
  private readonly client: Client | null;
  private readonly indexName: string;

  constructor(private readonly config: ConfigService) {
    const node = config.get<string>('ELASTICSEARCH_URL');
    const apiKey = config.get<string>('ELASTICSEARCH_API_KEY');
    this.indexName = config.get<string>('ELASTICSEARCH_PRODUCTS_INDEX') ?? 'products';
    if (node) {
      this.client = apiKey
        ? new Client({ node, auth: { apiKey } })
        : new Client({ node });
    } else {
      this.client = null;
    }
  }

  isConfigured(): boolean {
    return this.client !== null;
  }

  async searchProducts(
    query: string,
    locale: SearchLocale,
    limit: number,
  ): Promise<ProductSearchHit[]> {
    if (!this.client) return [];
    const langs = SEARCH_LOCALE_FALLBACK[locale] ?? SEARCH_LOCALE_FALLBACK.EN;
    const should: object[] = langs.map((lang) => {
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
        .map((h) => h._source as Record<string, unknown> | undefined)
        .filter(Boolean)
        .map((s) => ({
          id: String(s!.id),
          sku: String(s!.sku),
          translations: parseJsonStringMap(s!.translations as object),
          metadata:
            s!.metadata && typeof s!.metadata === 'object' && !Array.isArray(s!.metadata)
              ? (s!.metadata as Record<string, unknown>)
              : null,
          priceBase: s!.price_base != null ? String(s!.price_base) : null,
          stockQuantity: Number(s!.stock_quantity ?? 0),
        }));
    } catch (e) {
      this.log.error((e as Error).message);
      return [];
    }
  }
}
