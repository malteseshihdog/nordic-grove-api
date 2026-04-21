import type Redis from 'ioredis';
export declare class RedisService {
    private readonly client;
    private readonly log;
    constructor(client: Redis | null);
    enabled(): boolean;
    get(key: string): Promise<string | null>;
    setex(key: string, ttlSeconds: number, value: string): Promise<void>;
}
