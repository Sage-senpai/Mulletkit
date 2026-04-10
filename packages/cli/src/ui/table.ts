import Table from 'cli-table3'
import { type NormalizedVault, formatAPY, formatTVL, truncateAddress } from '@mulletkit/core'
import { brand, accent, muted } from './colours.js'

export function renderVaultTable(vaults: NormalizedVault[]): void {
  const table = new Table({
    head: ['Vault', 'Protocol', 'Chain', 'APY', 'TVL'],
    style: { head: ['cyan'] },
    colWidths: [30, 15, 12, 12, 12],
  })

  for (const vault of vaults) {
    table.push([
      vault.name,
      brand(vault.protocol.name),
      vault.network,
      accent(formatAPY(vault.analytics.apy.total)),
      formatTVL(vault.analytics.tvl.usd),
    ])
  }

  console.log(table.toString())
}

export function renderVaultDetail(vault: NormalizedVault): void {
  const table = new Table({ style: { head: ['cyan'] } })

  table.push(
    { 'Name': vault.name },
    { 'Address': muted(truncateAddress(vault.address)) },
    { 'Chain': `${vault.network} (${vault.chainId})` },
    { 'Protocol': brand(vault.protocol.name) },
    { 'APY (total)': accent(formatAPY(vault.analytics.apy.total)) },
    { 'APY (base)': formatAPY(vault.analytics.apy.base) },
    { 'APY (reward)': formatAPY(vault.analytics.apy.reward) },
    { 'TVL': formatTVL(vault.analytics.tvl.usd) },
    { 'Tags': vault.tags.join(', ') || '—' },
    { 'Redeemable': vault.isRedeemable ? accent('Yes') : muted('No') },
    { 'Underlying': vault.underlyingTokens.map((t) => t.symbol).join(', ') },
  )

  console.log(table.toString())
}
