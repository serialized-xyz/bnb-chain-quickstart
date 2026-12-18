// Hourly OHLCV candles for a BNB Smart Chain token.
// Usage: node examples/candles.mjs [tokenAddress]
import { get, print, bsc } from '../lib/client.mjs';

const address = process.argv[2] ?? bsc.tokens.CAKE;
print(await get('/v1/token/ohlcv', { chain: bsc.serializedChain, address, interval: '1h', limit: 24 }));
