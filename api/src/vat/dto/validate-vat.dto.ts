import { IsISO31661Alpha2, Matches, MaxLength, MinLength } from 'class-validator';

/**
 * EU VAT number check (country + national digits; national part without country prefix).
 */
export class ValidateVatDto {
  @IsISO31661Alpha2()
  country_code!: string;

  @Matches(/^[A-Z0-9.\-+/\s]+$/i)
  @MinLength(2)
  @MaxLength(20)
  vat_number!: string;
}
