import { ConfigService } from '@nestjs/config';
import type { CreateKlarnaCheckoutV3Dto } from './dto/create-klarna-checkout-v3.dto';
import type { CreatePaymentSessionDto } from './dto/create-payment-session.dto';
export interface KlarnaSessionResult {
    session_id: string;
    client_token: string;
    payment_method_categories?: unknown;
}
export interface KlarnaCheckoutV3OrderResponse {
    order_id: string;
    status?: string;
    html_snippet?: string;
    checkout_url?: string;
    start_checkout_url?: string;
}
export declare class KlarnaService {
    private readonly config;
    private readonly log;
    constructor(config: ConfigService);
    private authHeader;
    private baseUrl;
    private defaultMerchantUrls;
    createPaymentSession(dto: CreatePaymentSessionDto): Promise<KlarnaSessionResult>;
    createCheckoutV3Order(dto: CreateKlarnaCheckoutV3Dto): Promise<KlarnaCheckoutV3OrderResponse>;
    getCheckoutV3Order(klarnaOrderId: string): Promise<Record<string, unknown>>;
}
