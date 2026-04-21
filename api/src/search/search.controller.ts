import { Controller, Get, Query } from '@nestjs/common';
import { normalizeSearchLocale, type SearchLocale } from './types';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly search: SearchService) {}

  /**
   * Typeahead on `translations` JSON (Unicode). locale: sv, ar, ku_sor, ku_kur, en, de, fr (aliases: ckb→KU_SOR, kmr→KU_KUR).
   */
  @Get('products')
  async products(
    @Query('q') q = '',
    @Query('locale') localeRaw = 'sv',
    @Query('limit') limit = 12,
  ) {
    const safeLocale: SearchLocale = normalizeSearchLocale(localeRaw) ?? 'SV';
    const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 50);
    const { driver, hits } = await this.search.searchProducts(q, safeLocale, safeLimit);
    return { driver, locale: safeLocale, count: hits.length, hits };
  }
}
