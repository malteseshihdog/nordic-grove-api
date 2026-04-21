-- I18n: product display strings as JSON objects (Unicode-safe), not single-language columns.

ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "names" JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "descriptions" JSONB;

UPDATE "Product"
SET
  "names" = jsonb_strip_nulls(
    jsonb_build_object(
      'sv', to_jsonb("nameSv"),
      'en', CASE WHEN "nameEn" IS NOT NULL AND trim("nameEn") <> '' THEN to_jsonb("nameEn") ELSE NULL END
    )
  ),
  "descriptions" = CASE
    WHEN "description" IS NOT NULL AND trim("description") <> '' THEN jsonb_build_object('en', to_jsonb("description"))
    ELSE NULL
  END
WHERE jsonb_typeof("names") = 'object' AND "names" = '{}'::jsonb;

ALTER TABLE "Product" DROP COLUMN IF EXISTS "nameSv";
ALTER TABLE "Product" DROP COLUMN IF EXISTS "nameEn";
ALTER TABLE "Product" DROP COLUMN IF EXISTS "description";
