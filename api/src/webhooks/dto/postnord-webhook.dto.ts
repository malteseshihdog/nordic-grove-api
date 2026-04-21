import { IsOptional, IsString } from 'class-validator';

/** Normalised PostNord-style payload (map your carrier webhook JSON here). */
export class PostnordWebhookDto {
  @IsString()
  order_reference!: string;

  @IsString()
  tracking_number!: string;

  @IsOptional()
  @IsString()
  event_type?: string;
}
