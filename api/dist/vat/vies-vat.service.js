"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ViesVatService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViesVatService = void 0;
const common_1 = require("@nestjs/common");
const VIES_URL = 'https://ec.europa.eu/taxation_customs/vies/services/checkVatService';
let ViesVatService = ViesVatService_1 = class ViesVatService {
    log = new common_1.Logger(ViesVatService_1.name);
    async validateVat(countryCode, vatNumber) {
        const cc = countryCode.toUpperCase();
        const vn = vatNumber.replace(/\s+/g, '').toUpperCase();
        const envelope = `<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:ec.europa.eu:taxud:vies:services:checkVat:types">
  <soapenv:Header/>
  <soapenv:Body>
    <urn:checkVat>
      <urn:countryCode>${escapeXml(cc)}</urn:countryCode>
      <urn:vatNumber>${escapeXml(vn)}</urn:vatNumber>
    </urn:checkVat>
  </soapenv:Body>
</soapenv:Envelope>`;
        const controller = new AbortController();
        const t = setTimeout(() => controller.abort(), 15_000);
        try {
            const res = await fetch(VIES_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/xml; charset=utf-8',
                    SOAPAction: '',
                },
                body: envelope,
                signal: controller.signal,
            });
            const xml = await res.text();
            if (!res.ok) {
                this.log.warn(`VIES HTTP ${res.status}`);
                return faultResult(cc, vn, 'HTTP_ERROR', res.statusText);
            }
            return this.parseCheckVatResponse(xml, cc, vn);
        }
        catch (e) {
            const msg = e.message;
            this.log.warn(`VIES request failed: ${msg}`);
            return faultResult(cc, vn, 'MS_UNAVAILABLE', msg);
        }
        finally {
            clearTimeout(t);
        }
    }
    parseCheckVatResponse(xml, cc, vn) {
        const faultCode = pickXml(xml, 'faultcode');
        const faultString = pickXml(xml, 'faultstring');
        if (faultCode || faultString) {
            return faultResult(cc, vn, faultCode ?? 'SOAP_FAULT', faultString);
        }
        const validRaw = pickXml(xml, 'valid');
        const valid = validRaw?.toLowerCase() === 'true';
        return {
            valid,
            country_code: cc,
            vat_number: vn,
            name: pickXml(xml, 'name') ?? null,
            address: pickXml(xml, 'address') ?? null,
            request_date: pickXml(xml, 'requestDate') ?? null,
        };
    }
};
exports.ViesVatService = ViesVatService;
exports.ViesVatService = ViesVatService = ViesVatService_1 = __decorate([
    (0, common_1.Injectable)()
], ViesVatService);
function pickXml(xml, tag) {
    const re = new RegExp(`<(?:[^:>]+:)?${tag}>([^<]*)</(?:[^:>]+:)?${tag}>`, 'i');
    const m = xml.match(re);
    const v = m?.[1]?.trim();
    return v && v.length > 0 ? v : undefined;
}
function escapeXml(s) {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
function faultResult(cc, vn, code, str) {
    return {
        valid: false,
        country_code: cc,
        vat_number: vn,
        name: null,
        address: null,
        request_date: null,
        fault_code: code,
        fault_string: str,
    };
}
//# sourceMappingURL=vies-vat.service.js.map