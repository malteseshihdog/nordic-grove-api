import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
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
import { KlarnaMerchantUrlsDto, KlarnaOrderLineDto } from './create-payment-session.dto';

/**
 * Full cart JSON for Klarna Checkout v3 (POST /checkout/v3/orders) + link to your `Order` row.
 */
export class CreateKlarnaCheckoutV3Dto {
  @IsString()
  internalOrderId!: string;

  @IsOptional()
  @IsString()
  customerLocale?: string;

  @IsOptional()
  @IsEmail()
  customerEmail?: string;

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
