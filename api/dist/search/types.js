"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEARCH_LOCALE_FALLBACK = void 0;
exports.normalizeSearchLocale = normalizeSearchLocale;
exports.SEARCH_LOCALE_FALLBACK = {
    SV: ['SV', 'EN', 'AR', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
    EN: ['EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
    AR: ['AR', 'EN', 'SV', 'KU_SOR', 'KU_KUR', 'DE', 'FR'],
    KU_SOR: ['KU_SOR', 'KU_KUR', 'AR', 'EN', 'SV', 'DE', 'FR'],
    KU_KUR: ['KU_KUR', 'KU_SOR', 'EN', 'SV', 'AR', 'DE', 'FR'],
    DE: ['DE', 'EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'FR'],
    FR: ['FR', 'EN', 'SV', 'AR', 'KU_SOR', 'KU_KUR', 'DE'],
};
const CANONICAL_LOCALES = ['AR', 'SV', 'KU_KUR', 'KU_SOR', 'EN', 'DE', 'FR'];
function normalizeSearchLocale(raw) {
    const u = raw.trim().toUpperCase().replace(/-/g, '_');
    const aliases = {
        SV: 'SV',
        SE: 'SV',
        AR: 'AR',
        EN: 'EN',
        DE: 'DE',
        FR: 'FR',
        KU_SOR: 'KU_SOR',
        KU_SORANI: 'KU_SOR',
        CKB: 'KU_SOR',
        KU_KUR: 'KU_KUR',
        KU_KURMANJI: 'KU_KUR',
        KMR: 'KU_KUR',
    };
    if (aliases[u])
        return aliases[u];
    return CANONICAL_LOCALES.includes(u) ? u : null;
}
//# sourceMappingURL=types.js.map