import { Command } from 'commander'
import { createEarnClient, MulletkitError } from '@mulletkit/core'
import { renderVaultTable, renderVaultDetail } from '../ui/table.js'
import { createSpinner } from '../ui/spinner.js'
import { danger, white, muted, accent } from '../ui/colours.js'
import { getApiKey } from '../storage.js'

export function vaultsCommand(): Command {
  const vaults = new Command('vaults').description('Browse and inspect LI.FI Earn vaults')

  vaults
    .command('list')
    .description('List vaults with optional filters')
    .option('--chain <chainId>', 'Filter by chain ID', parseInt)
    .option('--asset <symbol>', 'Filter by asset symbol')
    .option('--protocol <name>', 'Filter by protocol name')
    .option('--sort <field>', 'Sort by apy or tvl', 'apy')
    .option('--limit <n>', 'Max results', parseInt)
    .action(async (opts: { chain?: number; asset?: string; protocol?: string; sort?: string; limit?: number }) => {
      const apiKey = getApiKey()
      if (!apiKey) {
        console.error(danger('Error:') + ' ' + white('No API key found. Set LIFI_API_KEY or run: mulletkit config set-key <key>'))
        process.exit(1)
      }

      const spinner = createSpinner('Fetching vaults...')
      spinner.start()

      try {
        const client = createEarnClient({ apiKey })
        const response = await client.fetchVaults({
          chainId: opts.chain,
          asset: opts.asset,
          protocol: opts.protocol,
          sortBy: opts.sort as 'apy' | 'tvl' | undefined,
          limit: opts.limit,
        })

        spinner.stop()
        console.log(muted(`Found ${response.data.length} of ${response.total} vaults\n`))
        renderVaultTable(response.data)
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

  vaults
    .command('get <chainId> <address>')
    .description('Get details for a specific vault')
    .action(async (chainId: string, address: string) => {
      const apiKey = getApiKey()
      if (!apiKey) {
        console.error(danger('Error:') + ' ' + white('No API key found. Set LIFI_API_KEY or run: mulletkit config set-key <key>'))
        process.exit(1)
      }

      const spinner = createSpinner('Fetching vault details...')
      spinner.start()

      try {
        const client = createEarnClient({ apiKey })
        const vault = await client.getVault(parseInt(chainId, 10), address)

        spinner.stop()
        renderVaultDetail(vault)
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

  return vaults
}
