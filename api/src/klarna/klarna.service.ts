import { BadGatewayException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { CreateKlarnaCheckoutV3Dto } from './dto/create-klarna-checkout-v3.dto';
import type { CreatePaymentSessionDto } from './dto/create-payment-session.dto';

export interface KlarnaSessionResult {
  session_id: string;
  client_token: string;
  payment_method_categories?: unknown;
}

export interface KlarnaCheckoutV3OrderResponse {
  order_id: string;
  status?: string;
  html_snippet?: string;
  checkout_url?: string;
  start_checkout_url?: string;
}

@Injectable()
export class KlarnaService {
  private readonly log = new Logger(KlarnaService.name);

  constructor(private readonly config: ConfigService) {}

  private authHeader(): string {
    const uid = this.config.get<string>('KLARNA_UID');
    const secret = this.config.get<string>('KLARNA_PASSWORD');
    if (!uid || !secret) {
      throw new ServiceUnavailableException('Klarna credentials are not configured');
    }
    const token = Buffer.from(`${uid}:${secret}`, 'utf8').toString('base64');
    return `Basic ${token}`;
  }

  private baseUrl(): string {
    return (
      this.config.get<string>('KLARNA_API_BASE')?.replace(/\/$/, '') ??
      'https://api.playground.klarna.com'
    );
  }

  private defaultMerchantUrls(): Record<string, string> {
    const terms = this.config.get<string>('KLARNA_URL_TERMS');
    const checkout = this.config.get<string>('KLARNA_URL_CHECKOUT');
    const confirmation = this.config.get<string>('KLARNA_URL_CONFIRMATION');
    const push = this.config.get<string>('KLARNA_URL_PUSH');
    const out: Record<string, string> = {};
    if (terms) out.terms = terms;
    if (checkout) out.checkout = checkout;
    if (confirmation) out.confirmation = confirmation;
    if (push) out.push = push;
    return out;
  }

  /**
   * Klarna Payments — create session (HTTP JSON, no platform plugins).
   * @see https://docs.klarna.com/payments/web-payments/integrate-with-klarna-payments/integrate-via-sdk/step-1-initiate-a-payment/
   */
  async createPaymentSession(dto: CreatePaymentSessionDto): Promise<KlarnaSessionResult> {
    const url = `${this.baseUrl()}/payments/v1/sessions`;
    const merchant_urls = { ...this.defaultMerchantUrls(), ...dto.merchant_urls };
    const body: Record<string, unknown> = {
      purchase_country: dto.purchase_country.toUpperCase(),
      purchase_currency: dto.purchase_currency,
      locale: dto.locale,
      order_amount: dto.order_amount,
      order_tax_amount: dto.order_tax_amount,
      order_lines: dto.order_lines,
      merchant_urls,
    };
    if (dto.attachment) body.attachment = dto.attachment;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: this.authHeader(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    if (!res.ok) {
      this.log.warn(`Klarna session failed ${res.status}: ${text.slice(0, 500)}`);
      throw new BadGatewayException({
        message: 'Klarna session could not be created',
        status: res.status,
        detail: safeJson(text),
      });
    }
    const data = JSON.parse(text) as KlarnaSessionResult;
    if (!data.session_id || !data.client_token) {
      this.log.error('Klarna response missing session_id or client_token');
      throw new ServiceUnavailableException('Unexpected Klarna response');
    }
    return data;
  }

  /**
   * Klarna Checkout v3 — create order from cart JSON (direct REST).
   * @see https://docs.klarna.com/checkout/set-up-a-purchase/integrate-via-sdk/step-1-create-a-new-order/
   */
  async createCheckoutV3Order(dto: CreateKlarnaCheckoutV3Dto): Promise<KlarnaCheckoutV3OrderResponse> {
    const url = `${this.baseUrl()}/checkout/v3/orders`;
    const merchant_urls = { ...this.defaultMerchantUrls(), ...dto.merchant_urls };
    const body: Record<string, unknown> = {
      purchase_country: dto.purchase_country.toUpperCase(),
      purchase_currency: dto.purchase_currency,
      locale: dto.locale,
      order_amount: dto.order_amount,
      order_tax_amount: dto.order_tax_amount,
      order_lines: dto.order_lines,
      merchant_urls,
      merchant_reference1: dto.internalOrderId,
    };
    if (dto.attachment) body.attachment = dto.attachment;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: this.authHeader(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) {
      this.log.warn(`Klarna Checkout v3 create failed ${res.status}: ${text.slice(0, 500)}`);
      throw new BadGatewayException({
        message: 'Klarna Checkout v3 order could not be created',
        status: res.status,
        detail: safeJson(text),
      });
    }
    const data = JSON.parse(text) as KlarnaCheckoutV3OrderResponse;
    if (!data.order_id) {
      this.log.error('Klarna Checkout v3 response missing order_id');
      throw new ServiceUnavailableException('Unexpected Klarna Checkout v3 response');
    }
    return data;
  }

  async getCheckoutV3Order(klarnaOrderId: string): Promise<Record<string, unknown>> {
    const url = `${this.baseUrl()}/checkout/v3/orders/${encodeURIComponent(klarnaOrderId)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { Authorization: this.authHeader() },
    });
    const text = await res.text();
    if (!res.ok) {
      this.log.warn(`Klarna Checkout v3 read failed ${res.status}: ${text.slice(0, 400)}`);
      throw new BadGatewayException({ message: 'Klarna order read failed', status: res.status });
    }
    return JSON.parse(text) as Record<string, unknown>;
  }
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}
