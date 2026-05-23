class PilotError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'PilotError';
    this.statusCode = statusCode;
  }
}

class AuthError extends PilotError {
  constructor(message, statusCode) {
    super(message, statusCode);
    this.name = 'AuthError';
  }
}

class RateLimitError extends PilotError {
  constructor(message, statusCode) {
    super(message, statusCode);
    this.name = 'RateLimitError';
  }
}

class PaymentRequiredError extends PilotError {
  constructor(message, statusCode) {
    super(message, statusCode);
    this.name = 'PaymentRequiredError';
  }
}

class Pilot {
  constructor(apiKey, options = {}) {
    this._apiKey = apiKey;
    this._baseUrl = (options.baseUrl || 'https://tools.nexomechanics.com/api/pilot').replace(/\/$/, '');
    this._timeout = options.timeout || 10000;
  }

  async send(destination, message) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this._timeout);

    let res;
    try {
      res = await fetch(`${this._baseUrl}/v1/forward`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this._apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ destination, message }),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    const data = await res.json().catch(() => ({}));
    const errMsg = data.error || 'request failed';

    if (res.status === 401) throw new AuthError(errMsg, 401);
    if (res.status === 402) throw new PaymentRequiredError(errMsg, 402);
    if (res.status === 403) throw new PilotError(errMsg, 403);
    if (res.status === 429) throw new RateLimitError(errMsg, 429);
    if (res.status >= 400) throw new PilotError(errMsg, res.status);

    return { remaining: data.remaining };
  }
}

module.exports = { Pilot, PilotError, AuthError, RateLimitError, PaymentRequiredError };
