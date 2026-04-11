'use client'

import { Suspense, useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAccount } from 'wagmi'
import { useDeposit, useVault } from '@mulletkit/react'
import { formatAPY, formatTVL, truncateAddress } from '@mulletkit/core'
import { CodePanel } from '@/components/CodePanel'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Loader2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react'

const STEPS = ['Quote', 'Approve', 'Execute', 'Confirm'] as const

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
              i < currentStep
                ? 'bg-mk-emerald-500 text-white'
                : i === currentStep
                ? 'bg-mk-purple-500 text-white'
                : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
            }`}
          >
            {i < currentStep ? '✓' : i + 1}
          </div>
          <span
            className={`text-sm font-medium ${
              i <= currentStep ? 'text-[var(--foreground)]' : 'text-[var(--muted-foreground)]'
            }`}
          >
            {step}
          </span>
          {i < STEPS.length - 1 && (
            <ArrowRight className="h-4 w-4 text-[var(--muted-foreground)] mx-1" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function DepositPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><div className="h-8 w-48 animate-pulse rounded bg-[var(--muted)]" /></div>}>
      <DepositContent />
    </Suspense>
  )
}

function DepositContent() {
  const searchParams = useSearchParams()
  const { address, isConnected } = useAccount()

  const vaultChain = searchParams.get('chain') ? parseInt(searchParams.get('chain')!) : 8453
  const vaultAddress = searchParams.get('vault') ?? ''

  const [fromToken, setFromToken] = useState('0x833589fcd6edb6e08f4c7c32d4f71b54bda02913')
  const [amount, setAmount] = useState('1')

  const { vault, isLoading: vaultLoading } = useVault(vaultChain, vaultAddress)
  const { deposit, quote, status, error, reset } = useDeposit()

  const stepIndex = useMemo(() => {
    switch (status) {
      case 'idle': return 0
      case 'quoting': return 0
      case 'approving': return 1
      case 'depositing': return 2
      case 'confirming': return 3
      case 'done': return 4
      case 'error': return -1
      default: return 0
    }
  }, [status])

  const handleGetQuote = async () => {
    if (!address || !vaultAddress) return
    const lpToken = vault?.lpTokens[0]?.address ?? vaultAddress
    await deposit({
      fromChain: vaultChain,
      toChain: vaultChain,
      fromToken,
      toToken: lpToken,
      fromAddress: address,
      fromAmount: amount,
    })
  }

  const codeSnippet = useMemo(() => {
    if (status === 'idle') {
      return `const { deposit } = useDeposit()

await deposit({
  fromChain: ${vaultChain},
  toChain: ${vaultChain},
  fromToken: '${truncateAddress(fromToken)}',
  toToken: '${vaultAddress ? truncateAddress(vaultAddress) : '0x...'}',
  fromAddress: walletAddress,
  fromAmount: '${amount}',
})`
    }
    if (quote) {
      return `// Quote received
const quote = {
  fromToken: '${quote.action.fromToken.symbol}',
  toToken: '${quote.action.toToken.symbol}',
  estimatedOut: '${quote.estimate.toAmount}',
  approvalAddr: '${truncateAddress(quote.estimate.approvalAddress)}',
}

// Execute with wagmi:
// sendTransaction(quote.transactionRequest)`
    }
    return '// Waiting...'
  }, [status, quote, vaultChain, fromToken, vaultAddress, amount])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Deposit</h1>
        <p className="mt-2 text-[var(--muted-foreground)]">
          Deposit into a vault with a step-by-step guided flow
        </p>
      </div>

      <StepIndicator currentStep={stepIndex} />

      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        <div className="space-y-6">
          {/* Vault info card */}
          {vault && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
              <h3 className="text-lg font-semibold">{vault.name}</h3>
              <div className="mt-3 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-[var(--muted-foreground)]">Protocol</div>
                  <span className="inline-flex mt-1 items-center rounded-full bg-mk-purple-100 px-2.5 py-0.5 text-xs font-medium text-mk-purple-600 dark:bg-mk-purple-900 dark:text-mk-purple-100">
                    {vault.protocol.name}
                  </span>
                </div>
                <div>
                  <div className="text-xs text-[var(--muted-foreground)]">APY</div>
                  <div className="mt-1 text-lg font-bold text-mk-emerald-500">
                    {formatAPY(vault.analytics.apy.total)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--muted-foreground)]">TVL</div>
                  <div className="mt-1 text-lg font-mono">{formatTVL(vault.analytics.tvl.usd)}</div>
                </div>
              </div>
            </div>
          )}

          {vaultAddress && !vault && !vaultLoading && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
              Vault not found. Check the chain ID and address.
            </div>
          )}

          {!vaultAddress && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 text-center text-[var(--muted-foreground)]">
              Select a vault from the <a href="/" className="text-mk-purple-500 underline">Explore</a> page to get started.
            </div>
          )}

          {/* Deposit form */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">From Token (address)</label>
              <input
                type="text"
                value={fromToken}
                onChange={(e) => setFromToken(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-mono"
                placeholder="0x..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-mono"
                placeholder="1.0"
              />
            </div>

            {!isConnected ? (
              <div className="pt-2">
                <ConnectButton />
              </div>
            ) : (
              <button
                onClick={handleGetQuote}
                disabled={status === 'quoting' || !vaultAddress}
                className="w-full rounded-lg bg-mk-purple-500 px-4 py-3 text-sm font-semibold text-white hover:bg-mk-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {status === 'quoting' && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === 'idle' ? 'Get Quote' : status === 'quoting' ? 'Fetching Quote...' : 'Quote Ready'}
              </button>
            )}
          </div>

          {/* Quote result */}
          {quote && (
            <div className="rounded-xl border border-mk-emerald-500/30 bg-mk-emerald-500/5 p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-5 w-5 text-mk-emerald-500" />
                <h3 className="font-semibold">Quote Summary</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-[var(--muted-foreground)]">From</div>
                <div className="font-mono">{quote.action.fromToken.symbol}</div>
                <div className="text-[var(--muted-foreground)]">To</div>
                <div className="font-mono">{quote.action.toToken.symbol}</div>
                <div className="text-[var(--muted-foreground)]">Estimated Output</div>
                <div className="font-mono text-mk-emerald-500">{quote.estimate.toAmount}</div>
                <div className="text-[var(--muted-foreground)]">Approval Address</div>
                <div className="font-mono text-xs">{truncateAddress(quote.estimate.approvalAddress)}</div>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-500" />
                <span className="text-sm font-medium text-red-800 dark:text-red-200">{error.message}</span>
              </div>
              <button
                onClick={reset}
                className="mt-3 text-sm text-mk-purple-500 underline"
              >
                Try again
              </button>
            </div>
          )}
        </div>

        {/* Code panel */}
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <CodePanel code={codeSnippet} title="useDeposit hook" />
          </div>
        </div>
      </div>
    </div>
  )
}
