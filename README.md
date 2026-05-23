# Pilot JavaScript SDK

```bash
npm install pilot-sdk
```

## Usage

```js
const { Pilot } = require('pilot-sdk');

const pilot = new Pilot('pk_your_api_key');
await pilot.send('prod-errors', '[error] db connection failed');
```

`send()` throws an `Error` on failure with the API error message.
