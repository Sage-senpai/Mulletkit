import 'dotenv/config'
import { Command } from 'commander'
import { renderBanner } from './ui/banner.js'
import { vaultsCommand } from './commands/vaults.js'
import { portfolioCommand } from './commands/portfolio.js'
import { quoteCommand } from './commands/quote.js'
import { configCommand } from './commands/config.js'

const program = new Command()

program
  .name('mulletkit')
  .description('🪱 mulletkit — Zod-typed CLI for LI.FI Earn')
  .version('0.1.0')
  .hook('preAction', () => {
    renderBanner()
  })

program.addCommand(vaultsCommand())
program.addCommand(portfolioCommand())
program.addCommand(quoteCommand())
program.addCommand(configCommand())

program.parse()
