export type SearchLocale = 'AR' | 'SV' | 'KU_KUR' | 'KU_SOR' | 'EN' | 'DE' | 'FR';
export interface ProductSearchHit {
    id: string;
    sku: string;
    translations: Record<string, string>;
    metadata: Record<string, unknown> | null;
    priceBase: string | null;
    stockQuantity: number;
}
export interface ProductSearchPort {
    searchProducts(query: string, locale: SearchLocale, limit: number): Promise<ProductSearchHit[]>;
}
export declare const SEARCH_LOCALE_FALLBACK: Record<SearchLocale, string[]>;
export declare function normalizeSearchLocale(raw: string): SearchLocale | null;
