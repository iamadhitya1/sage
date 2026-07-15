// All DB operations now go through Vercel API routes with Clerk JWT auth.
// Each function accepts `token` as its first argument.

async function api(token, path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

// ─── PROFILE ──────────────────────────────────────────────────────────────────

export async function getProfile(token) {
  return api(token, '/api/profile')
}

export async function upsertProfile(token, profile) {
  return api(token, '/api/profile', { method: 'POST', body: profile })
}

// ─── MEALS ────────────────────────────────────────────────────────────────────

export async function getMealsByDate(token, date) {
  const rows = await api(token, `/api/meals?date=${date}`)
  return rows
}

export async function getMealsRange(token, startDate, endDate) {
  const rows = await api(token, `/api/meals?startDate=${startDate}&endDate=${endDate}`)
  return rows
}

export async function insertMeal(token, date, meal) {
  return api(token, '/api/meals', { method: 'POST', body: { date, ...meal } })
}

export async function deleteMeal(token, mealId) {
  return api(token, `/api/meals?id=${mealId}`, { method: 'DELETE' })
}

// ─── WATER ────────────────────────────────────────────────────────────────────

export async function getWater(token, date) {
  const data = await api(token, `/api/water?date=${date}`)
  return data.glasses ?? 0
}

export async function setWater(token, date, glasses) {
  return api(token, '/api/water', { method: 'POST', body: { date, glasses } })
}

// ─── WEIGHT ───────────────────────────────────────────────────────────────────

export async function getWeights(token) {
  return api(token, '/api/weight')
}

export async function logWeight(token, date, weight) {
  return api(token, '/api/weight', { method: 'POST', body: { date, weight } })
}

// ─── CLEAR DATA ───────────────────────────────────────────────────────────────

export async function clearUserData(token) {
  return api(token, '/api/clear-data', { method: 'DELETE' })
}
