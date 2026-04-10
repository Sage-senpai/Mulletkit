import { ComposerQuoteSchema, StatusResponseSchema } from '../schemas/index.js'
import type { ComposerQuote, StatusResponse, QuoteParams } from '../types.js'
import { MulletkitError } from '../errors.js'
import { request, type HttpClientConfig } from './http.js'

export function createComposerApi(config: HttpClientConfig) {
  return {
    /**
     * Get a deposit quote from the Composer API.
     * `toToken` should be the vault's LP token address (lpTokens[0].address).
     * Quotes expire quickly — execute immediately, never cache.
     */
    async getQuote(params: QuoteParams): Promise<ComposerQuote> {
      const quote = await request(config, '/v1/quote', ComposerQuoteSchema, {
        fromChain: params.fromChain,
        toChain: params.toChain,
        fromToken: params.fromToken,
        toToken: params.toToken,
        fromAddress: params.fromAddress,
        toAddress: params.toAddress,
        fromAmount: params.fromAmount,
      })

      if (!quote.transactionRequest) {
        throw new MulletkitError('NO_ROUTES', 'No routes available for this deposit')
      }

      return quote
    },

    /**
     * Poll the status of a cross-chain transfer.
     * Keep calling until status is DONE or FAILED.
     */
    async getStatus(txHash: string, fromChain: number, toChain: number): Promise<StatusResponse> {
      return request(config, '/v1/status', StatusResponseSchema, {
        txHash,
        fromChain,
        toChain,
      })
    },

    /**
     * Poll status until terminal state (DONE or FAILED).
     * Polls every `intervalMs` (default 5000ms).
     */
    async pollStatus(
      txHash: string,
      fromChain: number,
      toChain: number,
      intervalMs: number = 5000,
    ): Promise<StatusResponse> {
      while (true) {
        const status = await this.getStatus(txHash, fromChain, toChain)
        if (status.status === 'DONE' || status.status === 'FAILED') {
          return status
        }
        await new Promise((resolve) => setTimeout(resolve, intervalMs))
      }
    },
  }
}
