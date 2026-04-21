import { ConfigService } from '@nestjs/config';
import { OrderFulfillmentService } from '../orders/order-fulfillment.service';
import { PostnordWebhookDto } from './dto/postnord-webhook.dto';
export declare class WebhooksController {
    private readonly fulfillment;
    private readonly config;
    constructor(fulfillment: OrderFulfillmentService, config: ConfigService);
    klarnaPush(body: Record<string, string>, orderIdQuery?: string): Promise<{
        ok: boolean;
        reason: string;
    } | {
        ok: boolean;
        reason?: undefined;
    }>;
    klarnaPushGet(orderId?: string): Promise<{
        ok: boolean;
        reason: string;
    } | {
        ok: boolean;
        reason?: undefined;
    }>;
    postnord(body: PostnordWebhookDto, auth?: string): Promise<{
        ok: boolean;
    }>;
}
