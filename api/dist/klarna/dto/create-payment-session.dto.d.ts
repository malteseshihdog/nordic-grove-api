export declare class KlarnaOrderLineDto {
    name: string;
    quantity: number;
    unit_price: number;
    tax_rate: number;
    total_amount: number;
    total_tax_amount: number;
}
export declare class KlarnaMerchantUrlsDto {
    terms?: string;
    checkout?: string;
    confirmation?: string;
    push?: string;
}
export declare class CreatePaymentSessionDto {
    purchase_country: string;
    purchase_currency: string;
    locale: string;
    order_amount: number;
    order_tax_amount: number;
    order_lines: KlarnaOrderLineDto[];
    merchant_urls?: KlarnaMerchantUrlsDto;
    attachment?: Record<string, unknown>;
}
