import { CreatePaymentSessionDto } from './dto/create-payment-session.dto';
import { KlarnaService } from './klarna.service';
export declare class KlarnaController {
    private readonly klarna;
    constructor(klarna: KlarnaService);
    createKlarnaSession(body: CreatePaymentSessionDto): Promise<{
        provider: string;
        session_id: string;
        client_token: string;
        payment_method_categories: {} | null;
    }>;
}
