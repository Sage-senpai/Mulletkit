import { Command } from 'commander'
import { setConfig } from '../storage.js'
import { accent, white } from '../ui/colours.js'

export function configCommand(): Command {
  const config = new Command('config').description('Manage mulletkit configuration')

  config
    .command('set-key <apiKey>')
    .description('Save your LI.FI API key to ~/.mulletkit/config.json')
    .action((apiKey: string) => {
      setConfig({ apiKey })
      console.log(accent('✓') + ' ' + white('API key saved to ~/.mulletkit/config.json'))
    })

  return config
}
