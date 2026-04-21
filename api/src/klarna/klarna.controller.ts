import { Body, Controller, Post } from '@nestjs/common';
import { CreatePaymentSessionDto } from './dto/create-payment-session.dto';
import { KlarnaService } from './klarna.service';

@Controller('checkout')
export class KlarnaController {
  constructor(private readonly klarna: KlarnaService) {}

  /**
   * Direct Klarna Payments session — returns `client_token` for your checkout page.
   * Load Klarna’s SDK from their CDN and pass `client_token` (Global Payments flow).
   */
  @Post('klarna/session')
  async createKlarnaSession(@Body() body: CreatePaymentSessionDto) {
    const session = await this.klarna.createPaymentSession(body);
    return {
      provider: 'klarna',
      session_id: session.session_id,
      client_token: session.client_token,
      payment_method_categories: session.payment_method_categories ?? null,
    };
  }
}
