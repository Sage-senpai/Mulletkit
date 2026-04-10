import { z } from 'zod'
import {
  NormalizedVaultSchema,
  VaultsResponseSchema,
  ChainSchema,
  ProtocolSchema,
  PositionSchema,
  PortfolioResponseSchema,
  ComposerQuoteSchema,
  StatusResponseSchema,
  TokenInfoSchema,
} from './schemas/index.js'

export type NormalizedVault = z.infer<typeof NormalizedVaultSchema>
export type VaultsResponse = z.infer<typeof VaultsResponseSchema>
export type Chain = z.infer<typeof ChainSchema>
export type Protocol = z.infer<typeof ProtocolSchema>
export type Position = z.infer<typeof PositionSchema>
export type PortfolioResponse = z.infer<typeof PortfolioResponseSchema>
export type ComposerQuote = z.infer<typeof ComposerQuoteSchema>
export type StatusResponse = z.infer<typeof StatusResponseSchema>
export type TokenInfo = z.infer<typeof TokenInfoSchema>

export interface FetchVaultsParams {
  chainId?: number
  asset?: string
  protocol?: string
  minTvlUsd?: number
  sortBy?: 'apy' | 'tvl'
  limit?: number
  cursor?: string
}

export interface QuoteParams {
  fromChain: number
  toChain: number
  fromToken: string
  toToken: string
  fromAddress: string
  toAddress?: string
  fromAmount: string
}

export interface EarnClientConfig {
  apiKey: string
  earnBaseUrl?: string
  composerBaseUrl?: string
}
