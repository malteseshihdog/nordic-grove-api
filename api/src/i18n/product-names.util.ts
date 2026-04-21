import type { Prisma } from '@prisma/client';

/** BCP-47-style keys stored in JSON (e.g. ckb = Sorani, kmr = Kurmanji Latin). */
export type NameLocaleKey = string;

export function parseJsonStringMap(
  json: Prisma.JsonValue | Record<string, unknown> | null | undefined,
): Record<string, string> {
  if (json == null || typeof json !== 'object' || Array.isArray(json)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(json as Record<string, unknown>)) {
    if (typeof v === 'string' && v.trim()) out[k] = v;
  }
  return out;
}

export function pickDisplayName(names: Record<string, string>, preferred: NameLocaleKey[]): string {
  for (const k of preferred) {
    const v = names[k];
    if (v) return v;
  }
  const first = Object.values(names)[0];
  return first ?? '';
}
