import { describe, it, expect } from 'vitest'
import { formatAPY, formatTVL, formatTokenAmount, truncateAddress } from '../src/utils/format.js'

describe('formatAPY', () => {
  it('formats a decimal APY as percentage', () => {
    expect(formatAPY(5.34)).toBe('5.34%')
  })

  it('formats a whole number APY', () => {
    expect(formatAPY(12)).toBe('12.00%')
  })

  it('formats zero APY', () => {
    expect(formatAPY(0)).toBe('0.00%')
  })

  it('returns dash for null', () => {
    expect(formatAPY(null)).toBe('—')
  })

  it('returns dash for undefined', () => {
    expect(formatAPY(undefined)).toBe('—')
  })
})

describe('formatTVL', () => {
  it('formats billions', () => {
    expect(formatTVL(1_500_000_000)).toBe('$1.50B')
  })

  it('formats millions from string', () => {
    expect(formatTVL('27844884')).toBe('$27.84M')
  })

  it('formats thousands', () => {
    expect(formatTVL(50000)).toBe('$50.00K')
  })

  it('formats small values', () => {
    expect(formatTVL(999)).toBe('$999')
  })

  it('handles zero', () => {
    expect(formatTVL(0)).toBe('$0')
  })
})

describe('formatTokenAmount', () => {
  it('formats USDC amount', () => {
    expect(formatTokenAmount('100000000', 6, 'USDC')).toBe('100.00 USDC')
  })

  it('formats large ETH amount', () => {
    expect(formatTokenAmount('1500000000000000000000', 18, 'ETH')).toBe('1.50K ETH')
  })
})

describe('truncateAddress', () => {
  it('truncates a standard address', () => {
    expect(truncateAddress('0x833589fcd6edb6e08f4c7c32d4f71b54bda02913')).toBe('0x8335…2913')
  })

  it('does not truncate short strings', () => {
    expect(truncateAddress('0x1234')).toBe('0x1234')
  })
})
