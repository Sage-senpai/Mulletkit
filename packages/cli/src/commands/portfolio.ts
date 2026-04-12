import { Command } from 'commander'
import Table from 'cli-table3'
import { createEarnClient, MulletkitError, formatTVL } from '@mulletkit/core'
import { createSpinner } from '../ui/spinner.js'
import { danger, white, muted, accent, brand } from '../ui/colours.js'
import { getApiKey } from '../storage.js'

export function portfolioCommand(): Command {
  return new Command('portfolio')
    .description('View portfolio positions for a wallet address')
    .argument('<walletAddress>', 'Wallet address to check')
    .action(async (walletAddress: string) => {
      const apiKey = getApiKey()
      if (!apiKey) {
        console.error(danger('Error:') + ' ' + white('No API key found. Set LIFI_API_KEY or run: mulletkit config set-key <key>'))
        process.exit(1)
      }

      const spinner = createSpinner('Fetching portfolio...')
      spinner.start()

      try {
        const client = createEarnClient({ apiKey })
        const positions = await client.getPositions(walletAddress)

        spinner.stop()

        if (positions.length === 0) {
          console.log(muted('No positions found for this address.'))
          return
        }

        const nonZero = positions.filter(pos => parseFloat(pos.balanceUsd) > 1)
        const totalUsd = positions.reduce((sum, pos) => sum + (parseFloat(pos.balanceUsd) || 0), 0)

        console.log(brand('Portfolio Summary'))
        console.log(muted(`Address: ${walletAddress}`))
        console.log(`Total Value: ${accent(formatTVL(totalUsd))}`)
        console.log(`Positions: ${accent(String(nonZero.length))} (${muted(`${positions.length} total`)})`)
        console.log()

        const table = new Table({
          head: ['Asset', 'Protocol', 'Chain', 'Balance', 'Value (USD)'],
          style: { head: ['cyan'] },
        })

        for (const pos of nonZero) {
          table.push([
            pos.asset.symbol,
            brand(pos.protocolName),
            muted(String(pos.chainId)),
            pos.balanceNative,
            accent(formatTVL(pos.balanceUsd)),
          ])
        }

        console.log(table.toString())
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
