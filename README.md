```
 _____ _____ __    __    _____ _____ _____ _____ _____
|     |  |  |  |  |  |  |   __|_   _|  |  |     |_   _|
| | | |  |  |  |__|  |__|   __| | | |    -|-   -| | |
|_|_|_|_____|_____|_____|_____| |_| |__|__|_____| |_|
```

# mulletkit

> Zod-typed TypeScript SDK + React hooks + CLI for LI.FI Earn

**Business in the front. Yield in the back.** A developer toolkit that wraps the LI.FI Earn and Composer APIs with type-safe schemas, React hooks, a terminal CLI, and a Next.js playground.

## Packages

| Package | Description |
|---------|-------------|
| `@mulletkit/core` | Typed API client + Zod schemas + utility functions |
| `@mulletkit/react` | React hooks — `useVaults`, `useVault`, `usePortfolio`, `useDeposit` |
| `@mulletkit/cli` | Terminal CLI — explore vaults, check portfolios, get quotes |
| `apps/playground` | Next.js 15 app — live API explorer + deposit flow + portfolio view |

## Quickstart

```bash
# Install
pnpm add @mulletkit/core

# Use
import { createEarnClient } from '@mulletkit/core'

const earn = createEarnClient({
  apiKey: process.env.LIFI_API_KEY!,
})

// Fetch top vaults on Base sorted by APY
const { data: vaults } = await earn.fetchVaults({
  chainId: 8453,
  sortBy: 'apy',
  limit: 10,
})

for (const vault of vaults) {
  console.log(`${vault.name} — ${earn.utils.formatAPY(vault.analytics.apy.total)}`)
}
```

### React

```bash
pnpm add @mulletkit/core @mulletkit/react
```

```tsx
import { EarnProvider, useVaults } from '@mulletkit/react'

function App() {
  return (
    <EarnProvider config={{ apiKey: process.env.NEXT_PUBLIC_LIFI_API_KEY! }}>
      <VaultList />
    </EarnProvider>
  )
}

function VaultList() {
  const { vaults, isLoading } = useVaults({ chainId: 8453, sortBy: 'apy' })

  if (isLoading) return <p>Loading...</p>

  return vaults.map(v => (
    <div key={v.slug}>{v.name} — {v.analytics.apy.total?.toFixed(2)}%</div>
  ))
}
```

## CLI Usage

```bash
# List vaults
mulletkit vaults list --chain 8453 --asset USDC --sort apy

# Get vault details
mulletkit vaults get 8453 0x5435bc53f2c61298167cdb11cdf0db2bfa259ca0

# Check portfolio
mulletkit portfolio 0xYourWalletAddress

# Get a deposit quote
mulletkit quote --vault 0xLP --chain 8453 --from-token 0xUSDC --amount 100 --wallet 0xYou

# Save API key
mulletkit config set-key YOUR_API_KEY
```

## Playground

```bash
# From monorepo root
pnpm install
pnpm build
pnpm dev
# Open http://localhost:3000
```

Three screens:
- **Explore** — filter and browse vaults by chain, asset, and APY/TVL
- **Deposit** — step-by-step deposit flow with quote preview
- **Portfolio** — view positions across all protocols

Each screen includes a live code panel showing the exact SDK call that produced the data on screen.

## API Coverage

| LI.FI Endpoint | mulletkit Function |
|---|---|
| `GET /v1/earn/vaults` | `earn.fetchVaults(params)` |
| `GET /v1/earn/vaults/:chain/:addr` | `earn.getVault(chainId, address)` |
| `GET /v1/earn/chains` | `earn.getChains()` |
| `GET /v1/earn/protocols` | `earn.getProtocols()` |
| `GET /v1/earn/portfolio/:addr/positions` | `earn.getPositions(address)` |
| `GET /v1/quote` (Composer) | `earn.getQuote(params)` |
| `GET /v1/status` (Composer) | `earn.getStatus(txHash, from, to)` |

## Tech Stack

- **TypeScript 5.4+** with `strict: true`
- **Zod** for runtime schema validation
- **viem** for EVM utilities
- **TanStack Query v5** for data fetching
- **wagmi v2** + **RainbowKit** for wallet connection
- **Next.js 15** with App Router and Turbopack
- **Tailwind CSS v4** with shadcn-inspired theming

## Acknowledgements

Built for [DeFi Mullet Hackathon #1](https://github.com/brucexu-eth/defi-mullet-hackathon) by LI.FI.
