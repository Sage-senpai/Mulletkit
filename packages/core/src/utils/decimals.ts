import { parseUnits, formatUnits } from 'viem'

/**
 * Parse a human-readable token amount to its smallest unit (bigint).
 * Uses viem's parseUnits for precision.
 * e.g. parseTokenAmount('100', 6) → 100000000n (USDC)
 * e.g. parseTokenAmount('1.5', 18) → 1500000000000000000n (ETH)
 */
export function parseTokenAmount(amount: string, decimals: number): bigint {
  return parseUnits(amount, decimals)
}

/**
 * Convert from smallest unit back to human-readable string.
 * e.g. fromWei(100000000n, 6) → '100'
 */
export function fromWei(amount: bigint, decimals: number): string {
  return formatUnits(amount, decimals)
}

/**
 * Alias for parseTokenAmount — convert to smallest unit.
 */
export function toWei(amount: string, decimals: number): bigint {
  return parseTokenAmount(amount, decimals)
}
