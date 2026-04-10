import { useQuery } from '@tanstack/react-query'
import type { FetchVaultsParams, NormalizedVault, VaultsResponse } from '@mulletkit/core'
import { useEarnClient } from '../context/EarnProvider.js'

interface UseVaultsResult {
  vaults: NormalizedVault[]
  total: number
  nextCursor: string | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function useVaults(params?: FetchVaultsParams): UseVaultsResult {
  const client = useEarnClient()

  const query = useQuery<VaultsResponse>({
    queryKey: ['mulletkit', 'vaults', params],
    queryFn: () => client.fetchVaults(params),
  })

  return {
    vaults: query.data?.data ?? [],
    total: query.data?.total ?? 0,
    nextCursor: query.data?.nextCursor ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
