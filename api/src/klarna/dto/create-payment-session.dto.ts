import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsISO31661Alpha2,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

/** One line item in minor units (Klarna Payments). */
export class KlarnaOrderLineDto {
  @IsString()
  name!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsInt()
  unit_price!: number;

  @IsInt()
  @Min(0)
  @Max(10000)
  tax_rate!: number;

  @IsInt()
  total_amount!: number;

  @IsInt()
  total_tax_amount!: number;
}

export class KlarnaMerchantUrlsDto {
  @IsOptional()
  @IsUrl({ require_tld: false })
  terms?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  checkout?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  confirmation?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  push?: string;
}

/**
 * Body for server-side Klarna Payments session (direct REST — no e‑commerce plugins).
 * Frontend uses returned `client_token` with Klarna’s JS SDK (CDN) to render widgets.
 */
export class CreatePaymentSessionDto {
  @IsISO31661Alpha2()
  purchase_country!: string;

  @IsString()
  purchase_currency!: string;

  @IsString()
  locale!: string;

  @IsInt()
  @Min(0)
  order_amount!: number;

  @IsInt()
  @Min(0)
  order_tax_amount!: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => KlarnaOrderLineDto)
  order_lines!: KlarnaOrderLineDto[];

  @IsOptional()
  @ValidateNested()
  @Type(() => KlarnaMerchantUrlsDto)
  merchant_urls?: KlarnaMerchantUrlsDto;

  @IsOptional()
  @IsObject()
  attachment?: Record<string, unknown>;
}
