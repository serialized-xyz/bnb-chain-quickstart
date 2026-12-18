// Latest swaps of a BNB Smart Chain token.
// Usage: node examples/trades.mjs [tokenAddress]
import { get, print, bsc } from '../lib/client.mjs';

const address = process.argv[2] ?? bsc.tokens.CAKE;
print(await get('/v1/token/trades', { chain: bsc.serializedChain, address, limit: 10 }));
