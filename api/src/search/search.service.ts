import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService } from '../redis/redis.service';
import { AlgoliaProductSearch } from './algolia-product.search';
import { ElasticsearchProductSearch } from './elasticsearch-product.search';
import { PostgresProductSearch } from './postgres-product.search';
import type { ProductSearchHit, SearchLocale } from './types';

type DriverKind = 'algolia' | 'elasticsearch' | 'postgres';

@Injectable()
export class SearchService {
  private readonly log = new Logger(SearchService.name);
  private readonly cacheTtl: number;

  constructor(
    private readonly config: ConfigService,
    private readonly redis: RedisService,
    private readonly algolia: AlgoliaProductSearch,
    private readonly elastic: ElasticsearchProductSearch,
    private readonly postgres: PostgresProductSearch,
  ) {
    this.cacheTtl = Number(config.get('SEARCH_CACHE_TTL_SECONDS') ?? 90);
  }

  private resolveDriver(): DriverKind {
    const forced = this.config.get<string>('SEARCH_DRIVER')?.toLowerCase();
    if (forced === 'algolia' || forced === 'elasticsearch' || forced === 'postgres') {
      return forced;
    }
    if (this.algolia.isConfigured()) return 'algolia';
    if (this.elastic.isConfigured()) return 'elasticsearch';
    return 'postgres';
  }

  async searchProducts(
    rawQuery: string,
    locale: SearchLocale,
    limit = 12,
  ): Promise<{ driver: DriverKind; hits: ProductSearchHit[] }> {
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
          return { driver, hits: JSON.parse(cached) as ProductSearchHit[] };
        } catch {
          /* ignore */
        }
      }
    }

    let hits: ProductSearchHit[];
    if (driver === 'algolia') {
      hits = await this.algolia.searchProducts(query, locale, limit);
    } else if (driver === 'elasticsearch') {
      hits = await this.elastic.searchProducts(query, locale, limit);
    } else {
      hits = await this.postgres.searchProducts(query, locale, limit);
    }

    if (this.redis.enabled()) {
      await this.redis.setex(cacheKey, this.cacheTtl, JSON.stringify(hits));
    }

    this.log.debug(`search driver=${driver} q="${query}" hits=${hits.length}`);
    return { driver, hits };
  }
}
