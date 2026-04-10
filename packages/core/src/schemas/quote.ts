import { z } from 'zod'

export const TokenInfoSchema = z.object({
  address: z.string(),
  symbol: z.string(),
  decimals: z.number(),
  chainId: z.number(),
  name: z.string().optional(),
  priceUSD: z.string().optional(),
})

export const EstimateSchema = z.object({
  fromAmount: z.string(),
  toAmount: z.string(),
  toAmountMin: z.string(),
  approvalAddress: z.string(),
  gasCosts: z.array(z.object({
    type: z.string(),
    estimate: z.string(),
    token: TokenInfoSchema,
    amountUSD: z.string().optional(),
  })).optional(),
})

export const TransactionRequestSchema = z.object({
  from: z.string(),
  to: z.string(),
  data: z.string(),
  value: z.string().optional(),
  chainId: z.number(),
  gasLimit: z.string().optional(),
  gasPrice: z.string().optional(),
})

export const ActionSchema = z.object({
  fromChainId: z.number(),
  toChainId: z.number(),
  fromToken: TokenInfoSchema,
  toToken: TokenInfoSchema,
  fromAmount: z.string(),
  slippage: z.number().optional(),
})

export const ComposerQuoteSchema = z.object({
  id: z.string().optional(),
  type: z.string().optional(),
  tool: z.string().optional(),
  action: ActionSchema,
  estimate: EstimateSchema,
  transactionRequest: TransactionRequestSchema,
})

export const StatusResponseSchema = z.object({
  status: z.enum(['PENDING', 'DONE', 'FAILED', 'NOT_FOUND', 'INVALID']),
  substatus: z.string().optional(),
  receiving: z.object({
    txHash: z.string().optional(),
    chainId: z.number().optional(),
    amount: z.string().optional(),
  }).optional(),
})
