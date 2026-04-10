import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode } from 'react'
import { EarnProvider } from '../src/context/EarnProvider.js'
import { useVaults } from '../src/hooks/useVaults.js'

const MOCK_VAULT = {
  name: 'USDC',
  slug: '8453-0xabc',
  tags: ['stablecoin'],
  address: '0xabc',
  chainId: 8453,
  network: 'Base',
  lpTokens: [],
  protocol: { url: 'https://example.com', name: 'morpho-v1' },
  provider: 'DEFILLAMA_PRO',
  syncedAt: '2026-04-10T00:00:00Z',
  analytics: {
    apy: { base: 5.0, total: 8.12, reward: 3.12 },
    tvl: { usd: '12500000' },
    apy1d: 8.0,
    apy7d: 7.5,
    apy30d: 8.0,
    updatedAt: '2026-04-10T00:00:00Z',
  },
  description: 'Test vault',
  redeemPacks: [],
  depositPacks: [{ name: 'test-zaps', stepsType: 'instant' }],
  isRedeemable: true,
  isTransactional: true,
  underlyingTokens: [{ symbol: 'USDC', address: '0x123', decimals: 6 }],
}

const MOCK_RESPONSE = {
  data: [MOCK_VAULT],
  nextCursor: null,
  total: 1,
}

const originalFetch = globalThis.fetch

beforeEach(() => {
  globalThis.fetch = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: () => Promise.resolve(MOCK_RESPONSE),
  })
})

afterEach(() => {
  globalThis.fetch = originalFetch
})

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <EarnProvider config={{ apiKey: 'test-key' }} queryClient={queryClient}>
        {children}
      </EarnProvider>
    )
  }
}

describe('useVaults', () => {
  it('returns loading state initially then resolves with vaults', async () => {
    const { result } = renderHook(() => useVaults(), { wrapper: createWrapper() })

    expect(result.current.isLoading).toBe(true)
    expect(result.current.vaults).toEqual([])

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.vaults).toHaveLength(1)
    expect(result.current.vaults[0].name).toBe('USDC')
    expect(result.current.vaults[0].analytics.apy.total).toBe(8.12)
    expect(result.current.error).toBeNull()
  })

  it('passes params to fetch call', async () => {
    const { result } = renderHook(
      () => useVaults({ chainId: 8453, asset: 'USDC', sortBy: 'apy' }),
      { wrapper: createWrapper() },
    )

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    const fetchCall = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0]
    const url = new URL(fetchCall[0])
    expect(url.searchParams.get('chainId')).toBe('8453')
    expect(url.searchParams.get('asset')).toBe('USDC')
    expect(url.searchParams.get('sortBy')).toBe('apy')
  })

  it('handles API errors', async () => {
    ;(globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: () => Promise.resolve('Internal Server Error'),
    })

    const { result } = renderHook(() => useVaults(), { wrapper: createWrapper() })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.error).toBeTruthy()
    expect(result.current.vaults).toEqual([])
  })
})
