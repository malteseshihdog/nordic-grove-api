-- New `products` table (UUID, translations JSONB, metadata JSONB) per product spec.
-- Clears order lines first because product IDs move from text CUID to UUID.

ALTER TABLE "OrderLine" DROP CONSTRAINT IF EXISTS "OrderLine_productId_fkey";

DELETE FROM "OrderLine";

DROP TABLE IF EXISTS "Product" CASCADE;

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(50) UNIQUE NOT NULL,
    price_base DECIMAL(12, 2),
    translations JSONB NOT NULL DEFAULT '{}'::jsonb,
    metadata JSONB,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ(6) NOT NULL DEFAULT NOW()
);

ALTER TABLE "OrderLine" ALTER COLUMN "productId" DROP NOT NULL;
ALTER TABLE "OrderLine" ALTER COLUMN "productId" TYPE UUID USING NULL::uuid;
ALTER TABLE "OrderLine" ALTER COLUMN "productId" SET NOT NULL;

ALTER TABLE "OrderLine"
  ADD CONSTRAINT "OrderLine_productId_fkey"
  FOREIGN KEY ("productId") REFERENCES products (id) ON DELETE RESTRICT ON UPDATE CASCADE;
