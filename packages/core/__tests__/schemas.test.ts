import { describe, it, expect } from 'vitest'
import {
  NormalizedVaultSchema,
  VaultsResponseSchema,
  ChainSchema,
  ChainsResponseSchema,
  PortfolioResponseSchema,
} from '../src/schemas/index.js'

const VALID_VAULT = {
  name: 'USDC',
  slug: '8453-0x0000000f2eb9f69274678c76222b35eec7588a65',
  tags: ['stablecoin', 'single'],
  address: '0x0000000f2eb9f69274678c76222b35eec7588a65',
  chainId: 8453,
  network: 'Base',
  lpTokens: [],
  protocol: {
    url: 'https://app.yo.xyz/vault/base/0x0000000f2eB9f69274678c76222B35eEc7588a65',
    name: 'yo-protocol',
  },
  provider: 'DEFILLAMA_PRO',
  syncedAt: '2026-04-10T13:13:06.781Z',
  analytics: {
    apy: { base: 5.03606, total: 17.03606, reward: 12 },
    tvl: { usd: '27844884' },
    apy1d: 17.10137,
    apy7d: 5.234539999999999,
    apy30d: 14.17001,
    updatedAt: '2026-04-10T10:01:48.286Z',
  },
  description: 'yoUSD',
  redeemPacks: [],
  depositPacks: [{ name: 'yo-zaps', stepsType: 'instant' }],
  isRedeemable: false,
  isTransactional: true,
  underlyingTokens: [
    { symbol: 'USDC', address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', decimals: 6 },
  ],
}

describe('NormalizedVaultSchema', () => {
  it('parses a valid vault response', () => {
    const result = NormalizedVaultSchema.safeParse(VALID_VAULT)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe('USDC')
      expect(result.data.analytics.apy.total).toBe(17.03606)
      expect(result.data.chainId).toBe(8453)
    }
  })

  it('accepts null description', () => {
    const vault = { ...VALID_VAULT, description: null }
    const result = NormalizedVaultSchema.safeParse(vault)
    expect(result.success).toBe(true)
  })

  it('accepts missing description (undefined)', () => {
    const { description, ...vaultWithoutDesc } = VALID_VAULT
    const result = NormalizedVaultSchema.safeParse(vaultWithoutDesc)
    expect(result.success).toBe(true)
  })

  it('accepts null apy fields', () => {
    const vault = {
      ...VALID_VAULT,
      analytics: {
        ...VALID_VAULT.analytics,
        apy: { base: null, total: null, reward: null },
        apy1d: null,
        apy7d: null,
        apy30d: null,
      },
    }
    const result = NormalizedVaultSchema.safeParse(vault)
    expect(result.success).toBe(true)
  })

  it('rejects missing required fields', () => {
    const { name, ...incomplete } = VALID_VAULT
    const result = NormalizedVaultSchema.safeParse(incomplete)
    expect(result.success).toBe(false)
  })

  it('rejects invalid chainId type', () => {
    const vault = { ...VALID_VAULT, chainId: 'not-a-number' }
    const result = NormalizedVaultSchema.safeParse(vault)
    expect(result.success).toBe(false)
  })
})

describe('VaultsResponseSchema', () => {
  it('parses a valid vaults response with pagination', () => {
    const response = {
      data: [VALID_VAULT],
      nextCursor: '8453-0x5435bc53f2c61298167cdb11cdf0db2bfa259ca0',
      total: 33,
    }
    const result = VaultsResponseSchema.safeParse(response)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.data).toHaveLength(1)
      expect(result.data.total).toBe(33)
    }
  })

  it('accepts null nextCursor', () => {
    const response = { data: [], nextCursor: null, total: 0 }
    const result = VaultsResponseSchema.safeParse(response)
    expect(result.success).toBe(true)
  })
})

describe('ChainSchema', () => {
  it('parses a valid chain', () => {
    const chain = { chainId: 8453, name: 'Base', networkCaip: 'eip155:8453' }
    const result = ChainSchema.safeParse(chain)
    expect(result.success).toBe(true)
  })

  it('rejects missing name', () => {
    const chain = { chainId: 8453, networkCaip: 'eip155:8453' }
    const result = ChainSchema.safeParse(chain)
    expect(result.success).toBe(false)
  })
})

describe('ChainsResponseSchema', () => {
  it('parses an array of chains', () => {
    const chains = [
      { chainId: 1, name: 'Ethereum', networkCaip: 'eip155:1' },
      { chainId: 8453, name: 'Base', networkCaip: 'eip155:8453' },
    ]
    const result = ChainsResponseSchema.safeParse(chains)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toHaveLength(2)
    }
  })
})

describe('PortfolioResponseSchema', () => {
  it('parses empty positions', () => {
    const response = { positions: [] }
    const result = PortfolioResponseSchema.safeParse(response)
    expect(result.success).toBe(true)
  })

  it('rejects missing positions key', () => {
    const result = PortfolioResponseSchema.safeParse({})
    expect(result.success).toBe(false)
  })
})
