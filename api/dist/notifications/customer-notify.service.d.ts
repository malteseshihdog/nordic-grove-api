import type { Order } from '@prisma/client';
export declare class CustomerNotifyService {
    private readonly log;
    notifyShipmentDispatched(order: Order, trackingNumber: string): Promise<void>;
    private pickShipmentMessage;
}
