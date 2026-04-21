import { PrismaService } from '../prisma/prisma.service';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';
export declare class PostgresProductSearch implements ProductSearchPort {
    private readonly prisma;
    constructor(prisma: PrismaService);
    searchProducts(query: string, _locale: SearchLocale, limit: number): Promise<ProductSearchHit[]>;
}
