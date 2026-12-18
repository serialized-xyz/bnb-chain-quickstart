// Token balances of a wallet on BNB Smart Chain, BNB and stablecoins included.
// Usage: node examples/wallet.mjs <walletAddress>
import { get, print, bsc } from '../lib/client.mjs';

const wallet = process.argv[2];
if (!wallet) {
  console.error('Usage: node examples/wallet.mjs <walletAddress>');
  process.exit(1);
}
print(await get('/v1/wallet/positions', {
  chain: bsc.serializedChain,
  wallet,
  includeNative: true,
  includeStables: true,
  limit: 20,
}));
