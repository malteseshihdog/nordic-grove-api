import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { parseJsonStringMap } from '../i18n/product-names.util';
import { PrismaService } from '../prisma/prisma.service';
import type { ProductSearchHit, ProductSearchPort, SearchLocale } from './types';

@Injectable()
export class PostgresProductSearch implements ProductSearchPort {
  constructor(private readonly prisma: PrismaService) {}

  async searchProducts(
    query: string,
    _locale: SearchLocale,
    limit: number,
  ): Promise<ProductSearchHit[]> {
    const q = query.trim();
    if (!q) return [];
    const pattern = `${q}%`;
    const rows = await this.prisma.$queryRaw<
      {
        id: string;
        sku: string;
        translations: Prisma.JsonValue;
        metadata: Prisma.JsonValue | null;
        price_base: unknown;
        stock_quantity: number;
      }[]
    >`
      SELECT id, sku, translations, metadata, price_base, stock_quantity
      FROM products
      WHERE stock_quantity > 0
        AND (
          sku ILIKE ${pattern}
          OR EXISTS (
            SELECT 1
            FROM jsonb_each_text(translations) AS kv
            WHERE kv.value ILIKE ${pattern}
          )
        )
      ORDER BY sku ASC
      LIMIT ${limit}
    `;
    return rows.map((r) => ({
      id: r.id,
      sku: r.sku,
      translations: parseJsonStringMap(r.translations),
      metadata: parseMetadata(r.metadata),
      priceBase: r.price_base != null ? String(r.price_base) : null,
      stockQuantity: r.stock_quantity,
    }));
  }
}

function parseMetadata(json: Prisma.JsonValue | null): Record<string, unknown> | null {
  if (json == null || typeof json !== 'object' || Array.isArray(json)) return null;
  return json as Record<string, unknown>;
}
