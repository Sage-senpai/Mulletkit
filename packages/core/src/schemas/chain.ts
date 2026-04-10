import { z } from 'zod'

export const ChainSchema = z.object({
  chainId: z.number(),
  name: z.string(),
  networkCaip: z.string(),
})

export const ChainsResponseSchema = z.array(ChainSchema)
