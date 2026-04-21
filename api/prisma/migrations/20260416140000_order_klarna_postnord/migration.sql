-- Klarna Checkout v3 + PostNord / customer notification fields (API-first, no plugins)

ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "klarna_order_id" TEXT;
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "customer_locale" TEXT NOT NULL DEFAULT 'sv-SE';
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "customer_email" TEXT;
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "push_subscription" JSONB;
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "tracking_number" TEXT;
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "shipping_carrier" TEXT DEFAULT 'postnord';

CREATE UNIQUE INDEX IF NOT EXISTS "Order_klarna_order_id_key" ON "Order"("klarna_order_id")
WHERE "klarna_order_id" IS NOT NULL;
