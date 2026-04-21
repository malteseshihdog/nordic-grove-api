import { ValidateVatDto } from './dto/validate-vat.dto';
import { ViesVatService } from './vies-vat.service';
export declare class VatController {
    private readonly vies;
    constructor(vies: ViesVatService);
    validate(body: ValidateVatDto): Promise<import("./vies-vat.service").VatValidationResult>;
}
