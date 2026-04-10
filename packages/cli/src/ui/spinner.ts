import ora, { type Ora } from 'ora'
import { brand } from './colours.js'

export function createSpinner(text: string): Ora {
  return ora({
    text: brand(text),
    spinner: 'dots',
  })
}
