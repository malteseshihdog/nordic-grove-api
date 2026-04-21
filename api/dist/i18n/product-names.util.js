"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseJsonStringMap = parseJsonStringMap;
exports.pickDisplayName = pickDisplayName;
function parseJsonStringMap(json) {
    if (json == null || typeof json !== 'object' || Array.isArray(json))
        return {};
    const out = {};
    for (const [k, v] of Object.entries(json)) {
        if (typeof v === 'string' && v.trim())
            out[k] = v;
    }
    return out;
}
function pickDisplayName(names, preferred) {
    for (const k of preferred) {
        const v = names[k];
        if (v)
            return v;
    }
    const first = Object.values(names)[0];
    return first ?? '';
}
//# sourceMappingURL=product-names.util.js.map