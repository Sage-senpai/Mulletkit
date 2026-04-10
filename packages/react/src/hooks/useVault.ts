import { useQuery } from '@tanstack/react-query'
import type { NormalizedVault } from '@mulletkit/core'
import { useEarnClient } from '../context/EarnProvider.js'

interface UseVaultResult {
  vault: NormalizedVault | undefined
  isLoading: boolean
  error: Error | null
}

export function useVault(chainId: number, address: string): UseVaultResult {
  const client = useEarnClient()

  const query = useQuery<NormalizedVault>({
    queryKey: ['mulletkit', 'vault', chainId, address],
    queryFn: () => client.getVault(chainId, address),
    enabled: !!chainId && !!address,
  })

  return {
    vault: query.data,
    isLoading: query.isLoading,
    error: query.error,
  }
}
