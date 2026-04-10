import { Command } from 'commander'
import Table from 'cli-table3'
import { createEarnClient, MulletkitError, formatAPY } from '@mulletkit/core'
import { createSpinner } from '../ui/spinner.js'
import { danger, white, muted, accent, brand } from '../ui/colours.js'
import { getApiKey } from '../storage.js'

export function quoteCommand(): Command {
  return new Command('quote')
    .description('Get a deposit quote for a vault')
    .requiredOption('--vault <address>', 'Vault LP token address (toToken)')
    .requiredOption('--chain <chainId>', 'Chain ID', parseInt)
    .requiredOption('--from-token <address>', 'Source token address')
    .requiredOption('--amount <n>', 'Amount in human-readable units (e.g. "100" for 100 USDC)')
    .requiredOption('--wallet <address>', 'Wallet address')
    .option('--to-chain <chainId>', 'Destination chain (defaults to --chain)', parseInt)
    .action(async (opts: {
      vault: string
      chain: number
      fromToken: string
      amount: string
      wallet: string
      toChain?: number
    }) => {
      const apiKey = getApiKey()
      if (!apiKey) {
        console.error(danger('Error:') + ' ' + white('No API key found. Set LIFI_API_KEY or run: mulletkit config set-key <key>'))
        process.exit(1)
      }

      const spinner = createSpinner('Fetching quote...')
      spinner.start()

      try {
        const client = createEarnClient({ apiKey })
        const quote = await client.getQuote({
          fromChain: opts.chain,
          toChain: opts.toChain ?? opts.chain,
          fromToken: opts.fromToken,
          toToken: opts.vault,
          fromAddress: opts.wallet,
          fromAmount: opts.amount,
        })

        spinner.stop()

        const table = new Table({ style: { head: ['cyan'] } })

        table.push(
          { 'From': `${quote.action.fromToken.symbol} on chain ${quote.action.fromChainId}` },
          { 'To': `${quote.action.toToken.symbol} on chain ${quote.action.toChainId}` },
          { 'From Amount': quote.action.fromAmount },
          { 'Estimated Out': accent(quote.estimate.toAmount) },
          { 'Min Out': muted(quote.estimate.toAmountMin) },
          { 'Approval Address': muted(quote.estimate.approvalAddress) },
          { 'Tx To': muted(quote.transactionRequest.to) },
        )

        console.log(brand('Quote Summary'))
        console.log(table.toString())
        console.log()
        console.log(muted('⚠ Quotes expire quickly — execute immediately after fetching.'))
      } catch (err) {
        spinner.stop()
        if (err instanceof MulletkitError) {
          console.error(danger('Error:') + ' ' + white(err.message))
        } else {
          console.error(danger('Error:') + ' ' + white(err instanceof Error ? err.message : 'Unknown error'))
        }
        process.exit(1)
      }
    })
}
