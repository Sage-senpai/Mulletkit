import { describe, it, expect } from 'vitest'
import { parseTokenAmount, fromWei, toWei } from '../src/utils/decimals.js'

describe('parseTokenAmount', () => {
  it('parses USDC amount (6 decimals)', () => {
    expect(parseTokenAmount('100', 6)).toBe(100_000_000n)
  })

  it('parses ETH amount (18 decimals)', () => {
    expect(parseTokenAmount('1', 18)).toBe(1_000_000_000_000_000_000n)
  })

  it('parses fractional amounts', () => {
    expect(parseTokenAmount('1.5', 6)).toBe(1_500_000n)
  })

  it('parses zero', () => {
    expect(parseTokenAmount('0', 18)).toBe(0n)
  })
})

describe('fromWei', () => {
  it('converts USDC from smallest unit', () => {
    expect(fromWei(100_000_000n, 6)).toBe('100')
  })

  it('converts ETH from wei', () => {
    expect(fromWei(1_500_000_000_000_000_000n, 18)).toBe('1.5')
  })
})

describe('toWei', () => {
  it('is an alias for parseTokenAmount', () => {
    expect(toWei('100', 6)).toBe(parseTokenAmount('100', 6))
  })
})
