export interface SendResult {
  remaining: number;
}

export interface PilotOptions {
  baseUrl?: string;
  timeout?: number;
}

export class PilotError extends Error {
  statusCode: number | undefined;
}

export class AuthError extends PilotError {}
export class RateLimitError extends PilotError {}
export class PaymentRequiredError extends PilotError {}

export class Pilot {
  constructor(apiKey: string, options?: PilotOptions);
  send(destination: string, message: string): Promise<SendResult>;
}
