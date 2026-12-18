// Token security on BNB Smart Chain: contract flags, liquidity safety, holder concentration.
// Usage: node examples/security.mjs [tokenAddress]
import { get, print, bsc } from '../lib/client.mjs';

const address = process.argv[2] ?? bsc.tokens.CAKE;
print(await get('/v1/token/security', { chain: bsc.serializedChain, address }));
