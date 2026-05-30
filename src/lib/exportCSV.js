export function exportMealsCSV(history, userName = 'User') {
  const rows = [['Date', 'Time', 'Meal', 'Calories', 'Protein (g)', 'Carbs (g)', 'Fat (g)']]

  const sorted = Object.entries(history).sort(([a], [b]) => a.localeCompare(b))
  for (const [date, meals] of sorted) {
    for (const meal of meals) {
      rows.push([date, meal.time || '', meal.name, meal.cal, meal.protein, meal.carbs, meal.fat])
    }
  }

  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `sage-nutrition-${userName.toLowerCase()}-${new Date().toISOString().split('T')[0]}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
