export interface SendResult {
  remaining: number;
}

export interface PilotOptions {
  baseUrl?: string;
  timeout?: number;
}

export class Pilot {
  constructor(apiKey: string, options?: PilotOptions);
  send(destination: string, message: string): Promise<SendResult>;
}
