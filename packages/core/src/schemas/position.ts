import { z } from 'zod'
import { NormalizedVaultSchema } from './vault.js'

export const PositionSchema = z.object({
  vault: NormalizedVaultSchema,
  balance: z.string(),
  balanceUsd: z.string(),
  underlyingBalance: z.string().nullable(),
  underlyingBalanceUsd: z.string().nullable(),
  yieldEarned: z.string().nullable(),
  yieldEarnedUsd: z.string().nullable(),
})

export const PortfolioResponseSchema = z.object({
  positions: z.array(PositionSchema),
})
