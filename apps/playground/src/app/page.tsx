'use client'

import { useState, useMemo } from 'react'
import { useVaults } from '@mulletkit/react'
import type { FetchVaultsParams } from '@mulletkit/core'
import { VaultTable } from '@/components/VaultTable'
import { CodePanel } from '@/components/CodePanel'

const CHAINS = [
  { value: '', label: 'All Chains' },
  { value: '1', label: 'Ethereum' },
  { value: '10', label: 'Optimism' },
  { value: '137', label: 'Polygon' },
  { value: '8453', label: 'Base' },
  { value: '42161', label: 'Arbitrum' },
  { value: '43114', label: 'Avalanche' },
]

const ASSETS = [
  { value: '', label: 'All Assets' },
  { value: 'USDC', label: 'USDC' },
  { value: 'USDT', label: 'USDT' },
  { value: 'ETH', label: 'ETH' },
  { value: 'DAI', label: 'DAI' },
  { value: 'WBTC', label: 'WBTC' },
]

export default function ExplorePage() {
  const [chainId, setChainId] = useState('')
  const [asset, setAsset] = useState('')
  const [sortBy, setSortBy] = useState<'apy' | 'tvl'>('apy')

  const params: FetchVaultsParams = useMemo(() => ({
    chainId: chainId ? parseInt(chainId) : undefined,
    asset: asset || undefined,
    sortBy,
    limit: 20,
  }), [chainId, asset, sortBy])

  const { vaults, isLoading, error } = useVaults(params)

  const codeSnippet = useMemo(() => {
    const lines = ['const response = await earn.fetchVaults({']
    if (chainId) lines.push(`  chainId: ${chainId},`)
    if (asset) lines.push(`  asset: '${asset}',`)
    lines.push(`  sortBy: '${sortBy}',`)
    lines.push('  limit: 20,')
    lines.push('})')
    return lines.join('\n')
  }, [chainId, asset, sortBy])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Explore Vaults</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">
          Discover DeFi yield opportunities across chains and protocols
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <select
          value={chainId}
          onChange={(e) => setChainId(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
        >
          {CHAINS.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>

        <select
          value={asset}
          onChange={(e) => setAsset(e.target.value)}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
        >
          {ASSETS.map((a) => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>

        <div className="flex rounded-lg border border-[var(--border)] overflow-hidden">
          <button
            onClick={() => setSortBy('apy')}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              sortBy === 'apy'
                ? 'bg-mk-purple-500 text-white'
                : 'bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]'
            }`}
          >
            APY
          </button>
          <button
            onClick={() => setSortBy('tvl')}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              sortBy === 'tvl'
                ? 'bg-mk-purple-500 text-white'
                : 'bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--muted)]'
            }`}
          >
            TVL
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          <strong>Error:</strong> {error.message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        <VaultTable vaults={vaults} isLoading={isLoading} />
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <CodePanel code={codeSnippet} title="@mulletkit/core" />
          </div>
        </div>
      </div>
    </div>
  )
}
