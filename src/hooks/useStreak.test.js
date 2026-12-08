import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { calcStreak } from './useStreak'

function dateKey(daysAgo) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().split('T')[0]
}

describe('calcStreak', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-19T12:00:00Z'))
  })
  afterEach(() => vi.useRealTimers())

  it('returns 0 for empty history', () => {
    expect(calcStreak({})).toBe(0)
  })

  it('counts a single day logged today as a streak of 1', () => {
    const history = { [dateKey(0)]: [{ name: 'rice and dal' }] }
    expect(calcStreak(history)).toBe(1)
  })

  it('counts consecutive days correctly', () => {
    const history = {
      [dateKey(0)]: [{ name: 'meal' }],
      [dateKey(1)]: [{ name: 'meal' }],
      [dateKey(2)]: [{ name: 'meal' }],
    }
    expect(calcStreak(history)).toBe(3)
  })

  it('does not break the streak if today has no log yet', () => {
    const history = {
      [dateKey(1)]: [{ name: 'meal' }],
      [dateKey(2)]: [{ name: 'meal' }],
    }
    expect(calcStreak(history)).toBe(2)
  })

  it('stops counting at the first gap', () => {
    const history = {
      [dateKey(0)]: [{ name: 'meal' }],
      [dateKey(1)]: [{ name: 'meal' }],
      // gap at 2 days ago
      [dateKey(3)]: [{ name: 'meal' }],
    }
    expect(calcStreak(history)).toBe(2)
  })

  it('ignores a day with an empty meal array', () => {
    const history = { [dateKey(0)]: [] }
    expect(calcStreak(history)).toBe(0)
  })
})
