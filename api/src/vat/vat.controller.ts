import { Body, Controller, Post } from '@nestjs/common';
import { ValidateVatDto } from './dto/validate-vat.dto';
import { ViesVatService } from './vies-vat.service';

@Controller('vat')
export class VatController {
  constructor(private readonly vies: ViesVatService) {}

  /** EU Commission VIES — use when the customer enters company VAT at checkout address step. */
  @Post('validate')
  async validate(@Body() body: ValidateVatDto) {
    return this.vies.validateVat(body.country_code, body.vat_number);
  }
}
