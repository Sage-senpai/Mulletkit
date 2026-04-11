'use client'

import { type NormalizedVault, formatAPY, formatTVL, truncateAddress } from '@mulletkit/core'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface VaultTableProps {
  vaults: NormalizedVault[]
  isLoading: boolean
}

function SkeletonRow() {
  return (
    <tr className="border-b border-[var(--border)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 w-24 animate-pulse rounded bg-[var(--muted)]" />
        </td>
      ))}
    </tr>
  )
}

export function VaultTable({ vaults, isLoading }: VaultTableProps) {
  if (isLoading) {
    return (
      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
              <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Vault</th>
              <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Protocol</th>
              <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Chain</th>
              <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">APY</th>
              <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">TVL</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (vaults.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border)] p-12 text-center">
        <p className="text-lg font-medium">No vaults found</p>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--muted)]">
            <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Vault</th>
            <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Protocol</th>
            <th className="px-4 py-3 text-left font-medium text-[var(--muted-foreground)]">Chain</th>
            <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">APY</th>
            <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]">TVL</th>
            <th className="px-4 py-3 text-right font-medium text-[var(--muted-foreground)]"></th>
          </tr>
        </thead>
        <tbody>
          {vaults.map((vault) => (
            <tr
              key={vault.slug}
              className="border-b border-[var(--border)] transition-colors hover:bg-[var(--muted)]"
            >
              <td className="px-4 py-3">
                <div>
                  <div className="font-medium">{vault.name}</div>
                  <div className="text-xs text-[var(--muted-foreground)] font-mono">
                    {truncateAddress(vault.address)}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center rounded-full bg-mk-purple-100 px-2.5 py-0.5 text-xs font-medium text-mk-purple-600 dark:bg-mk-purple-900 dark:text-mk-purple-100">
                  {vault.protocol.name}
                </span>
              </td>
              <td className="px-4 py-3 text-[var(--muted-foreground)]">{vault.network}</td>
              <td className="px-4 py-3 text-right font-mono text-mk-emerald-500 font-medium">
                {formatAPY(vault.analytics.apy.total)}
              </td>
              <td className="px-4 py-3 text-right font-mono">
                {formatTVL(vault.analytics.tvl.usd)}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/deposit?chain=${vault.chainId}&vault=${vault.address}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-mk-purple-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-mk-purple-600 transition-colors"
                >
                  Deposit <ArrowRight className="h-3 w-3" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
