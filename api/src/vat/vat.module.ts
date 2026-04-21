import { Module } from '@nestjs/common';
import { VatController } from './vat.controller';
import { ViesVatService } from './vies-vat.service';

@Module({
  controllers: [VatController],
  providers: [ViesVatService],
  exports: [ViesVatService],
})
export class VatModule {}
