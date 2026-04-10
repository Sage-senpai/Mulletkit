import { useQuery } from '@tanstack/react-query'
import { type Position, formatTVL } from '@mulletkit/core'
import { useEarnClient } from '../context/EarnProvider.js'

interface UsePortfolioResult {
  positions: Position[]
  totalUsd: string
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function usePortfolio(address?: string): UsePortfolioResult {
  const client = useEarnClient()

  const query = useQuery<Position[]>({
    queryKey: ['mulletkit', 'portfolio', address],
    queryFn: () => client.getPositions(address!),
    enabled: !!address,
  })

  const positions = query.data ?? []
  const totalUsd = positions.reduce((sum, pos) => {
    return sum + (parseFloat(pos.balanceUsd) || 0)
  }, 0)

  return {
    positions,
    totalUsd: formatTVL(totalUsd),
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
