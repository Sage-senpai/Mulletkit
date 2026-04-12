'use client'

import { useState, useMemo } from 'react'
import { useAccount } from 'wagmi'
import { usePortfolio } from '@mulletkit/react'
import { formatTVL } from '@mulletkit/core'
import { CodePanel } from '@/components/CodePanel'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Wallet, TrendingUp } from 'lucide-react'

export default function PortfolioPage() {
  const { address: connectedAddress, isConnected } = useAccount()
  const [manualAddress, setManualAddress] = useState('')

  const activeAddress = connectedAddress ?? (manualAddress || undefined)
  const { positions, totalUsd, isLoading, error } = usePortfolio(activeAddress)

  const codeSnippet = useMemo(() => {
    if (!activeAddress) {
      return `const { positions, totalUsd } = usePortfolio(
  walletAddress // connect or enter manually
)`
    }
    return `const { positions, totalUsd } = usePortfolio(
  '${activeAddress}'
)

// positions: ${positions.length} found
// totalUsd: ${totalUsd}`
  }, [activeAddress, positions.length, totalUsd])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Portfolio</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">
          View your DeFi positions across all supported protocols
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        <div className="space-y-6">
          {/* Address input */}
          {!isConnected && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
              <label className="block text-sm font-medium mb-2">Wallet Address</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={manualAddress}
                  onChange={(e) => setManualAddress(e.target.value)}
                  placeholder="0x..."
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-mono"
                />
                <ConnectButton showBalance={false} />
              </div>
            </div>
          )}

          {/* Summary cards */}
          {activeAddress && (
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
                <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                  <Wallet className="h-4 w-4" />
                  <span className="text-sm">Total Value</span>
                </div>
                <div className="mt-2 text-2xl font-bold">
                  {isLoading ? (
                    <div className="h-8 w-24 animate-pulse rounded bg-[var(--muted)]" />
                  ) : (
                    totalUsd
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
                <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Positions</span>
                </div>
                <div className="mt-2 text-2xl font-bold">
                  {isLoading ? (
                    <div className="h-8 w-12 animate-pulse rounded bg-[var(--muted)]" />
                  ) : (
                    positions.length
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
              <strong>Error:</strong> {error.message}
            </div>
          )}

          {/* Positions table */}
          {activeAddress && !isLoading && positions.length === 0 && !error && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] p-12 text-center">
              <Wallet className="h-12 w-12 text-[var(--muted-foreground)] mb-4" />
              <p className="text-lg font-medium">No positions found</p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                This wallet has no active DeFi positions tracked by LI.FI Earn
              </p>
              <a
                href="/"
                className="mt-4 rounded-lg bg-mk-purple-500 px-4 py-2 text-sm font-medium text-white hover:bg-mk-purple-600 transition-colors"
              >
                Explore Vaults
              </a>
            </div>
          )}

          {isLoading && activeAddress && (
            <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
                    <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Vault</th>
                    <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Protocol</th>
                    <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">Balance</th>
                    <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">APY</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 3 }).map((_, i) => (
                    <tr key={i} className="border-b border-[var(--border)]">
                      {Array.from({ length: 4 }).map((_, j) => (
                        <td key={j} className="px-4 py-3">
                          <div className="h-4 w-20 animate-pulse rounded bg-[var(--muted)]" />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {positions.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
                    <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Asset</th>
                    <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Protocol</th>
                    <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Chain</th>
                    <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">Balance</th>
                    <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">Value (USD)</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((pos, i) => (
                    <tr key={i} className="border-b border-[var(--border)] transition-colors hover:bg-[var(--muted)]">
                      <td className="px-4 py-3">
                        <div className="font-medium">{pos.asset.symbol}</div>
                        <div className="text-xs text-[var(--muted-foreground)]">{pos.asset.name}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-mk-purple-100 px-2.5 py-0.5 text-xs font-medium text-mk-purple-600 dark:bg-mk-purple-900 dark:text-mk-purple-100">
                          {pos.protocolName}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[var(--muted-foreground)]">{pos.chainId}</td>
                      <td className="px-4 py-3 text-right font-mono">{pos.balanceNative}</td>
                      <td className="px-4 py-3 text-right font-mono text-mk-emerald-500">{formatTVL(pos.balanceUsd)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!activeAddress && !isConnected && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] p-12 text-center">
              <Wallet className="h-12 w-12 text-[var(--muted-foreground)] mb-4" />
              <p className="text-lg font-medium">Connect or enter a wallet</p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Enter an address above or connect your wallet to view positions
              </p>
            </div>
          )}
        </div>

        {/* Code panel */}
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <CodePanel code={codeSnippet} title="usePortfolio hook" />
          </div>
        </div>
      </div>
    </div>
  )
}
