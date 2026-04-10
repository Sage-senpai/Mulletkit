import boxen from 'boxen'
import { brand, muted } from './colours.js'

export function renderBanner(): void {
  const banner = boxen(
    `${brand('🪱 mulletkit')}\n${muted('business in the front.')}\n${muted('yield in the back.')}`,
    {
      padding: 1,
      borderColor: '#8B5CF6',
      borderStyle: 'round',
    },
  )
  console.log(banner)
  console.log()
}
