/**
 * Format APY as a percentage string.
 * Returns '—' for null/undefined values.
 */
export function formatAPY(apy: number | null | undefined): string {
  if (apy === null || apy === undefined) return '—'
  return `${apy.toFixed(2)}%`
}

/**
 * Format TVL in USD with abbreviations.
 * e.g. 1234567 → "$1.23M", 999 → "$999"
 */
export function formatTVL(tvlUsd: string | number): string {
  const value = typeof tvlUsd === 'string' ? parseFloat(tvlUsd) : tvlUsd
  if (isNaN(value)) return '$0'

  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}K`
  }
  return `$${value.toFixed(0)}`
}

/**
 * Format a token amount with its symbol.
 */
export function formatTokenAmount(amount: string, decimals: number, symbol: string): string {
  const value = Number(amount) / Math.pow(10, decimals)
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M ${symbol}`
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(2)}K ${symbol}`
  }
  return `${value.toFixed(decimals > 6 ? 4 : 2)} ${symbol}`
}

/**
 * Truncate an address for display.
 * e.g. "0x1234567890abcdef" → "0x1234…cdef"
 */
export function truncateAddress(address: string, chars: number = 4): string {
  if (address.length <= chars * 2 + 2) return address
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`
}
