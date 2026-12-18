# Serialized BNB Chain Quickstart

Onchain market data and token security checks for apps built on BNB Smart Chain (BSC), compatible with other EVM networks, from one API.

Serialized is the data layer behind trading terminals, bots and wallets: prices, candles, trades, holders, wallet balances and PnL, plus a safety check on every token contract. This repository shows how to call it on BNB Smart Chain in a few lines, with no indexer to run and no SDK to install.

## Technology Stack

- **Blockchain**: BNB Smart Chain + EVM-compatible chains (and Solana)
- **Smart Contracts**: none. Serialized is an offchain API that reads BNB Smart Chain data; it deploys no contract
- **API**: REST (`https://api.serialized.xyz`) and live streams
- **Examples**: Node.js 18+ (native `fetch`), no dependency
- **Docs**: [docs.serialized.xyz](https://docs.serialized.xyz)

## Supported Networks

| Network | Chain ID | Serialized chain id |
|---|---|---|
| BNB Smart Chain Mainnet | 56 | `evm:56` |
| Ethereum Mainnet | 1 | `evm:1` |
| Base | 8453 | `evm:8453` |
| Arbitrum One | 42161 | `evm:42161` |
| Solana | n/a | `solana` |

30+ chains in total: [docs.serialized.xyz/supported-chains](https://docs.serialized.xyz/supported-chains)

## Contract Addresses

Serialized has no smart contract of its own. The examples read these BNB Smart Chain tokens:

| Network | Token | Address |
|---|---|---|
| BNB Mainnet | WBNB | `0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c` |
| BNB Mainnet | CAKE | `0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82` |

Network settings used by the examples: [`config/networks.json`](config/networks.json)

## Features

- **Real-time token data on BNB Chain**: price, market cap, liquidity, volume and launchpad status for any BSC token
- **Candles and trades**: OHLCV at every interval and the latest swaps, ready for charts and trading views
- **Holders**: top holders with wallet labels (snipers, bundlers, whales...)
- **Token security**: what the contract still lets the owner do (mint, blacklist, fee changes, liquidity pulls, sell blocks), so apps can warn users about honeypots and rugs before they buy
- **Wallets**: balances and PnL for any wallet on BNB Smart Chain and other EVM networks

## Getting Started

1. Get an API key at [serialized.xyz](https://serialized.xyz)
2. Copy `.env.example` to `.env` and paste your key, or export it:

```bash
export SERIALIZED_API_KEY=your_key
```

3. Run an example:

```bash
node examples/token.mjs                 # CAKE details on BNB Chain
node examples/candles.mjs               # last 24 hourly candles
node examples/trades.mjs                # latest swaps
node examples/holders.mjs               # top holders
node examples/security.mjs              # contract safety check
node examples/wallet.mjs 0xYourWallet   # wallet balances on BNB Chain
```

Every example takes an optional token address as first argument, for instance:

```bash
node examples/security.mjs 0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c
```

## Calling the API directly

```bash
curl 'https://api.serialized.xyz/v1/token?chain=evm:56&address=0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82' \
  -H 'Authorization: YOUR_API_KEY'
```

The key goes in the `Authorization` header as is, without a `Bearer` prefix. See [Authentication](https://docs.serialized.xyz/authentication).

## Links

- Website: [serialized.xyz](https://serialized.xyz)
- Token audits: [serializedaudit.io](https://serializedaudit.io)
- Docs: [docs.serialized.xyz](https://docs.serialized.xyz)
- X: [@serialized_xyz](https://x.com/serialized_xyz)
- Community: [t.me/serialized_community](https://t.me/serialized_community)

## License

MIT
