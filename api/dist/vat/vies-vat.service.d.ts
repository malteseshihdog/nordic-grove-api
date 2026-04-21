export interface VatValidationResult {
    valid: boolean;
    country_code: string;
    vat_number: string;
    name: string | null;
    address: string | null;
    request_date: string | null;
    fault_code?: string;
    fault_string?: string;
}
export declare class ViesVatService {
    private readonly log;
    validateVat(countryCode: string, vatNumber: string): Promise<VatValidationResult>;
    private parseCheckVatResponse;
}
