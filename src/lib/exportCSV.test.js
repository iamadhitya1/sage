import { describe, it, expect } from 'vitest'
import { buildMealsCSV } from './exportCSV'

describe('buildMealsCSV', () => {
  it('includes the header row', () => {
    const csv = buildMealsCSV({})
    expect(csv).toBe('"Date","Time","Meal","Calories","Protein (g)","Carbs (g)","Fat (g)"')
  })

  it('sorts entries by date ascending', () => {
    const history = {
      '2026-08-02': [{ name: 'dinner', cal: 500, protein: 20, carbs: 40, fat: 15 }],
      '2026-08-01': [{ name: 'breakfast', cal: 300, protein: 10, carbs: 30, fat: 5 }],
    }
    const rows = buildMealsCSV(history).split('\n')
    expect(rows[1]).toContain('breakfast')
    expect(rows[2]).toContain('dinner')
  })

  it('escapes embedded double quotes in meal names', () => {
    const history = { '2026-08-01': [{ name: 'rice and "dal"', cal: 400, protein: 10, carbs: 60, fat: 5 }] }
    const csv = buildMealsCSV(history)
    expect(csv).toContain('"rice and ""dal"""')
  })

  it('handles multiple meals on the same day', () => {
    const history = {
      '2026-08-01': [
        { name: 'breakfast', cal: 300, protein: 10, carbs: 30, fat: 5 },
        { name: 'lunch', cal: 600, protein: 25, carbs: 70, fat: 15 },
      ],
    }
    const rows = buildMealsCSV(history).split('\n')
    expect(rows).toHaveLength(3) // header + 2 meals
  })
})
