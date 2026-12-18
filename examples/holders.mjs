// Top holders of a BNB Smart Chain token, with wallet labels.
// Usage: node examples/holders.mjs [tokenAddress]
import { get, print, bsc } from '../lib/client.mjs';

const address = process.argv[2] ?? bsc.tokens.CAKE;
print(await get('/v1/token/holders', { chain: bsc.serializedChain, address, limit: 20 }));
