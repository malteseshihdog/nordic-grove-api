import { KlarnaMerchantUrlsDto, KlarnaOrderLineDto } from './create-payment-session.dto';
export declare class CreateKlarnaCheckoutV3Dto {
    internalOrderId: string;
    customerLocale?: string;
    customerEmail?: string;
    purchase_country: string;
    purchase_currency: string;
    locale: string;
    order_amount: number;
    order_tax_amount: number;
    order_lines: KlarnaOrderLineDto[];
    merchant_urls?: KlarnaMerchantUrlsDto;
    attachment?: Record<string, unknown>;
}
