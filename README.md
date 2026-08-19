# 💸 x402 Payment Demo

A demo implementation of x402 micropayments for AI agents. Shows how agents can pay for API calls autonomously using USDC on Base.

## What is x402?

x402 is a protocol that enables pay-per-call API access. Instead of managing API keys and subscriptions, agents pay a tiny amount (fractions of a cent) per request using cryptocurrency.

## Features

- **Automatic Payment** — Agent detects 402 status and pays automatically
- **Multi-Network** — Supports Base, Solana, and Tempo
- **Receipt Proof** — Returns cryptographic proof of payment
- **No API Keys** — Just wallet balance, no signup required

## How It Works

```
Agent → API Request → 402 Payment Required
Agent → Signs Payment → Submits Proof
API → Verifies → Returns Data
```

## Quick Start

```bash
npm install
npm run demo
```

## Example

```typescript
import { x402Fetch } from './src/client';

// Automatically handles x402 payment
const response = await x402Fetch('https://stableenrich.dev/api/exa/search', {
  method: 'POST',
  body: JSON.stringify({ query: 'AI agents' })
});

const data = await response.json();
console.log(data);
```

## Pricing Examples

| API | Cost per Call |
|-----|---------------|
| Web Search (Exa) | ~$0.001 |
| People Enrichment | ~$0.01 |
| Image Generation | ~$0.04 |
| Email Send | ~$0.02 |

## Environment

```bash
WALLET_PATH=~/.agentcash/wallet.json
NETWORK=base
```

## License

MIT
