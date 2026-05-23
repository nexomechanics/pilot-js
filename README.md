# Pilot JavaScript SDK

```bash
npm install pilot-sdk
```

## Usage

```js
const { Pilot } = require('pilot-sdk');

const pilot = new Pilot('pk_your_api_key');
await pilot.send('prod_errors', 'Deploy failed on server 3');
```

## Error handling

```js
const { Pilot, AuthError, RateLimitError, PaymentRequiredError, PilotError } = require('pilot-sdk');

const pilot = new Pilot('pk_your_api_key');

try {
  await pilot.send('prod_errors', 'Deploy failed');
} catch (e) {
  if (e instanceof AuthError) console.error('Invalid API key');
  else if (e instanceof RateLimitError) console.error('Slow down');
  else if (e instanceof PaymentRequiredError) console.error('Upgrade required');
  else if (e instanceof PilotError) console.error(`Error ${e.statusCode}: ${e.message}`);
}
```
