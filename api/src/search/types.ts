/**
 * Locale / translation keys stored in `products.translations` (e.g. AR, SV, KU_KUR, KU_SOR).
 * API accepts lowercase query param; it is normalized to these canonical keys.
 */
export type SearchLocale = 'AR' | 'SV' | 'KU_KUR' | 'KU_SOR' | 'EN' | 'DE' | 'FR';

export interface ProductSearchHit {
  id: string;
  sku: string;
  translations: Record<string, string>;
  metadata: Record<string, unknown> | null;
  /** Decimal as string for JSON safety */
  priceBase: string | null;
  stockQuantity: number;
}

export interface ProductSearchPort {
  searchProducts(query: string, locale: SearchLocale, limit: number): Promise<ProductSearchHit[]>;
}

export const SEARCH_LOCALE_FALLBACK: Record<SearchLocale, string[]> = {
  SV: ['SV', 'EN', 'AR', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
  EN: ['EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
  AR: ['AR', 'EN', 'SV', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
  KU_SOR: ['KU_SOR', 'KU_KUR', 'AR', 'EN', 'SV', 'DE', 'FR'],
  KU_KUR: ['KU_KUR', 'KU_SOR', 'EN', 'SV', 'AR', 'DE', 'FR'],
  DE: ['DE', 'EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'FR'],
  FR: ['FR', 'EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'DE'],
};

const CANONICAL_LOCALES: readonly SearchLocale[] = ['AR', 'SV', 'KU_KUR', 'KU_SOR', 'EN', 'DE', 'FR'];

export function normalizeSearchLocale(raw: string): SearchLocale | null {
  const u = raw.trim().toUpperCase().replace(/-/g, '_');
  const aliases: Record<string, SearchLocale> = {
    SV: 'SV',
    SE: 'SV',
    AR: 'AR',
    EN: 'EN',
    DE: 'DE',
    FR: 'FR',
    KU_SOR: 'KU_SOR',
    KU_SORANI: 'KU_SOR',
    CKB: 'KU_SOR',
    KU_KUR: 'KU_KUR',
    KU_KURMANJI: 'KU_KUR',
    KMR: 'KU_KUR',
  };
  if (aliases[u]) return aliases[u];
  return (CANONICAL_LOCALES as readonly string[]).includes(u) ? (u as SearchLocale) : null;
}
