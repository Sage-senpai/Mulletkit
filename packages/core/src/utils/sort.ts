import type { NormalizedVault } from '../types.js'

/**
 * Sort vaults by a given field in descending order.
 * 'apy' sorts by analytics.apy.total (nulls last).
 * 'tvl' sorts by analytics.tvl.usd (as numeric, nulls last).
 */
export function sortVaults(
  vaults: NormalizedVault[],
  sortBy: 'apy' | 'tvl',
): NormalizedVault[] {
  return [...vaults].sort((a, b) => {
    if (sortBy === 'apy') {
      const aVal = a.analytics.apy.total ?? -Infinity
      const bVal = b.analytics.apy.total ?? -Infinity
      return bVal - aVal
    }

    const aVal = parseFloat(a.analytics.tvl.usd) || 0
    const bVal = parseFloat(b.analytics.tvl.usd) || 0
    return bVal - aVal
  })
}
