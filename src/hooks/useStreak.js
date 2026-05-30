export function calcStreak(history) {
  const today = new Date().toISOString().split('T')[0]
  let streak = 0
  let d = new Date()
  while (true) {
    const key = d.toISOString().split('T')[0]
    if (history[key] && history[key].length > 0) {
      streak++
      d.setDate(d.getDate() - 1)
    } else if (key === today) {
      // today not logged yet — don't break streak
      d.setDate(d.getDate() - 1)
    } else {
      break
    }
    if (streak > 365) break
  }
  return streak
}
