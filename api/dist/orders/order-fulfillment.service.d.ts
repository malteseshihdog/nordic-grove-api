import { CustomerNotifyService } from '../notifications/customer-notify.service';
import { PrismaService } from '../prisma/prisma.service';
import { KlarnaService } from '../klarna/klarna.service';
export declare class OrderFulfillmentService {
    private readonly prisma;
    private readonly klarna;
    private readonly notify;
    private readonly log;
    constructor(prisma: PrismaService, klarna: KlarnaService, notify: CustomerNotifyService);
    attachKlarnaCheckoutV3(internalOrderId: string, klarnaOrderId: string, patch: {
        customerLocale?: string;
        customerEmail?: string;
    }): Promise<void>;
    syncFromKlarnaPush(klarnaOrderId: string): Promise<void>;
    handlePostnordDispatch(input: {
        orderReference: string;
        trackingNumber: string;
        eventType?: string;
    }): Promise<void>;
}
