import { z } from 'zod'

export const UnderlyingTokenSchema = z.object({
  symbol: z.string(),
  address: z.string(),
  decimals: z.number(),
})

export const LpTokenSchema = z.object({
  symbol: z.string(),
  address: z.string(),
  decimals: z.number(),
})

export const ProtocolSchema = z.object({
  url: z.string(),
  name: z.string(),
})

export const ApySchema = z.object({
  base: z.number().nullable(),
  total: z.number().nullable(),
  reward: z.number().nullable(),
})

export const TvlSchema = z.object({
  usd: z.string(),
})

export const AnalyticsSchema = z.object({
  apy: ApySchema,
  tvl: TvlSchema,
  apy1d: z.number().nullable(),
  apy7d: z.number().nullable(),
  apy30d: z.number().nullable(),
  updatedAt: z.string(),
})

export const PackSchema = z.object({
  name: z.string(),
  stepsType: z.string(),
})

export const NormalizedVaultSchema = z.object({
  name: z.string(),
  slug: z.string(),
  tags: z.array(z.string()),
  address: z.string(),
  chainId: z.number(),
  network: z.string(),
  lpTokens: z.array(LpTokenSchema),
  protocol: ProtocolSchema,
  provider: z.string(),
  syncedAt: z.string(),
  analytics: AnalyticsSchema,
  description: z.string().nullable().optional(),
  redeemPacks: z.array(PackSchema),
  depositPacks: z.array(PackSchema),
  isRedeemable: z.boolean(),
  isTransactional: z.boolean(),
  underlyingTokens: z.array(UnderlyingTokenSchema),
})

export const VaultsResponseSchema = z.object({
  data: z.array(NormalizedVaultSchema),
  nextCursor: z.string().nullable().optional(),
  total: z.number(),
})
