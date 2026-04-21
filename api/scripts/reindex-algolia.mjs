/**
 * Push `products` rows into Algolia: `translations` JSON + flat `name_*` for per-key search.
 */
import { PrismaClient } from '@prisma/client';
import algoliasearch from 'algoliasearch';

const prisma = new PrismaClient();
const appId = process.env.ALGOLIA_APP_ID;
const adminKey = process.env.ALGOLIA_ADMIN_API_KEY;
const indexName = process.env.ALGOLIA_PRODUCTS_INDEX ?? 'products';

if (!appId || !adminKey) {
  console.error('Missing ALGOLIA_APP_ID or ALGOLIA_ADMIN_API_KEY');
  process.exit(1);
}

function asStringRecord(json) {
  if (!json || typeof json !== 'object' || Array.isArray(json)) return {};
  const out = {};
  for (const [k, v] of Object.entries(json)) {
    if (typeof v === 'string' && v.trim()) out[k] = v;
  }
  return out;
}

function flatNameFields(translations) {
  const flat = {};
  for (const [lang, text] of Object.entries(translations)) {
    const field = `name_${lang.replace(/-/g, '_')}`;
    flat[field] = text;
  }
  return flat;
}

const client = algoliasearch(appId, adminKey);
const index = client.initIndex(indexName);

const products = await prisma.product.findMany();
const objects = products.map((p) => {
  const translations = asStringRecord(p.translations);
  return {
    objectID: p.id,
    id: p.id,
    sku: p.sku,
    translations,
    metadata: p.metadata ?? {},
    price_base: p.priceBase != null ? String(p.priceBase) : null,
    stock_quantity: p.stockQuantity,
    ...flatNameFields(translations),
  };
});

await index.saveObjects(objects);
console.log(`Indexed ${objects.length} records → ${indexName}`);
await prisma.$disconnect();
