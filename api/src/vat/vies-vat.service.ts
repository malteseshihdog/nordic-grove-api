import { Injectable, Logger } from '@nestjs/common';

const VIES_URL = 'https://ec.europa.eu/taxation_customs/vies/services/checkVatService';

export interface VatValidationResult {
  valid: boolean;
  country_code: string;
  vat_number: string;
  name: string | null;
  address: string | null;
  request_date: string | null;
  /** VIES fault code when not valid / service error */
  fault_code?: string;
  fault_string?: string;
}

@Injectable()
export class ViesVatService {
  private readonly log = new Logger(ViesVatService.name);

  /**
   * Live check against the European Commission VIES SOAP endpoint (direct HTTP, no third‑party plugin).
   */
  async validateVat(countryCode: string, vatNumber: string): Promise<VatValidationResult> {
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
    } catch (e) {
      const msg = (e as Error).message;
      this.log.warn(`VIES request failed: ${msg}`);
      return faultResult(cc, vn, 'MS_UNAVAILABLE', msg);
    } finally {
      clearTimeout(t);
    }
  }

  private parseCheckVatResponse(xml: string, cc: string, vn: string): VatValidationResult {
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
}

function pickXml(xml: string, tag: string): string | undefined {
  const re = new RegExp(`<(?:[^:>]+:)?${tag}>([^<]*)</(?:[^:>]+:)?${tag}>`, 'i');
  const m = xml.match(re);
  const v = m?.[1]?.trim();
  return v && v.length > 0 ? v : undefined;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function faultResult(
  cc: string,
  vn: string,
  code: string,
  str?: string,
): VatValidationResult {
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
