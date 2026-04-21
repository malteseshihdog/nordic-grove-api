import { PrismaService } from '../prisma/prisma.service';
import { CreateKlarnaCheckoutV3Dto } from '../klarna/dto/create-klarna-checkout-v3.dto';
import { KlarnaService } from '../klarna/klarna.service';
import { OrderFulfillmentService } from './order-fulfillment.service';
export declare class OrdersCheckoutController {
    private readonly prisma;
    private readonly klarna;
    private readonly fulfillment;
    constructor(prisma: PrismaService, klarna: KlarnaService, fulfillment: OrderFulfillmentService);
    createKlarnaCheckoutV3(dto: CreateKlarnaCheckoutV3Dto): Promise<{
        provider: string;
        order_id: string;
        html_snippet: string | null;
        checkout_url: string | null;
        start_checkout_url: string | null;
    }>;
}
