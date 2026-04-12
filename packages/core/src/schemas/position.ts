import { z } from 'zod'

export const PositionAssetSchema = z.object({
  address: z.string(),
  name: z.string(),
  symbol: z.string(),
  decimals: z.number(),
})

export const PositionSchema = z.object({
  chainId: z.number(),
  protocolName: z.string(),
  asset: PositionAssetSchema,
  balanceUsd: z.string(),
  balanceNative: z.string(),
})

export const PortfolioResponseSchema = z.object({
  positions: z.array(PositionSchema),
})
