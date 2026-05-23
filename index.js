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

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || `request failed with status ${res.status}`);
    }

    const data = await res.json();
    return { remaining: data.remaining };
  }
}

module.exports = { Pilot };
