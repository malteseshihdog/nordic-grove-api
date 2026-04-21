import { type SearchLocale } from './types';
import { SearchService } from './search.service';
export declare class SearchController {
    private readonly search;
    constructor(search: SearchService);
    products(q?: string, localeRaw?: string, limit?: number): Promise<{
        driver: "algolia" | "elasticsearch" | "postgres";
        locale: SearchLocale;
        count: number;
        hits: import("./types").ProductSearchHit[];
    }>;
}
