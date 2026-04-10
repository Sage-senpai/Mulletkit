import { useState, useCallback } from 'react'
import { type ComposerQuote, type QuoteParams, MulletkitError } from '@mulletkit/core'
import { useEarnClient } from '../context/EarnProvider.js'

export type DepositStatus = 'idle' | 'quoting' | 'approving' | 'depositing' | 'confirming' | 'done' | 'error'

export interface DepositParams {
  fromChain: number
  toChain: number
  fromToken: string
  toToken: string
  fromAddress: string
  toAddress?: string
  fromAmount: string
}

export interface DepositResult {
  txHash: string
  status: 'done' | 'error'
}

interface UseDepositResult {
  deposit: (params: DepositParams) => Promise<ComposerQuote>
  quote: ComposerQuote | null
  status: DepositStatus
  txHash: string | null
  error: MulletkitError | null
  reset: () => void
}

export function useDeposit(): UseDepositResult {
  const client = useEarnClient()
  const [quote, setQuote] = useState<ComposerQuote | null>(null)
  const [status, setStatus] = useState<DepositStatus>('idle')
  const [txHash, setTxHash] = useState<string | null>(null)
  const [error, setError] = useState<MulletkitError | null>(null)

  const reset = useCallback(() => {
    setQuote(null)
    setStatus('idle')
    setTxHash(null)
    setError(null)
  }, [])

  const deposit = useCallback(async (params: DepositParams): Promise<ComposerQuote> => {
    try {
      setStatus('quoting')
      setError(null)

      const quoteParams: QuoteParams = {
        fromChain: params.fromChain,
        toChain: params.toChain,
        fromToken: params.fromToken,
        toToken: params.toToken,
        fromAddress: params.fromAddress,
        toAddress: params.toAddress,
        fromAmount: params.fromAmount,
      }

      const quoteResult = await client.getQuote(quoteParams)
      setQuote(quoteResult)
      setStatus('approving')

      // Return the quote so the caller can use wagmi to:
      // 1. Check allowance via readContract
      // 2. Send approve tx if needed
      // 3. Send the deposit tx via sendTransaction(quoteResult.transactionRequest)
      // 4. Poll status for cross-chain transfers
      return quoteResult
    } catch (err) {
      const mulletkitError = err instanceof MulletkitError
        ? err
        : new MulletkitError('API_ERROR', err instanceof Error ? err.message : 'Unknown error')
      setError(mulletkitError)
      setStatus('error')
      throw mulletkitError
    }
  }, [client])

  return {
    deposit,
    quote,
    status,
    txHash,
    error,
    reset,
  }
}
