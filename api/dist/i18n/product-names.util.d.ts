import type { Prisma } from '@prisma/client';
export type NameLocaleKey = string;
export declare function parseJsonStringMap(json: Prisma.JsonValue | Record<string, unknown> | null | undefined): Record<string, string>;
export declare function pickDisplayName(names: Record<string, string>, preferred: NameLocaleKey[]): string;
