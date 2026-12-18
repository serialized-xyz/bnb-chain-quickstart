// Token details on BNB Smart Chain: price, market cap, liquidity, volume.
// Usage: node examples/token.mjs [tokenAddress]
import { get, print, bsc } from '../lib/client.mjs';

const address = process.argv[2] ?? bsc.tokens.CAKE;
print(await get('/v1/token', { chain: bsc.serializedChain, address }));
