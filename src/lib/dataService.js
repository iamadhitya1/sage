import { supabase } from './supabase.js'

// ─── PROFILE ──────────────────────────────────────────────────────────────────

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single()
  if (error) return null
  return { ...data, isPremium: data.is_premium }
}

export async function upsertProfile(userId, profile) {
  // Map camelCase app fields → snake_case DB columns, drop unknown keys
  const row = {
    user_id: userId,
    name: profile.name,
    goal: profile.goal,
    cal: profile.cal,
    protein: profile.protein,
    carbs: profile.carbs,
    fat: profile.fat,
    water: profile.water,
    weight: profile.weight ?? null,
    is_premium: profile.isPremium ?? false,
    updated_at: new Date().toISOString(),
  }
  const { data, error } = await supabase
    .from('profiles')
    .upsert(row)
    .select()
    .single()
  if (error) throw error
  // Map back to camelCase for the app
  return { ...data, isPremium: data.is_premium }
}

// ─── MEALS ────────────────────────────────────────────────────────────────────

export async function getMealsByDate(userId, date) {
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .eq('date', date)
    .order('created_at', { ascending: true })
  if (error) return []
  return data
}

export async function getMealsRange(userId, startDate, endDate) {
  const { data, error } = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date', { ascending: true })
  if (error) return []
  return data
}

export async function insertMeal(userId, date, meal) {
  const { data, error } = await supabase
    .from('meals')
    .insert({
      user_id: userId,
      date,
      name: meal.name,
      time: meal.time,
      cal: meal.cal,
      protein: meal.protein,
      carbs: meal.carbs,
      fat: meal.fat,
    })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteMeal(mealId) {
  const { error } = await supabase
    .from('meals')
    .delete()
    .eq('id', mealId)
  if (error) throw error
}

// ─── WATER ────────────────────────────────────────────────────────────────────

export async function getWater(userId, date) {
  const { data } = await supabase
    .from('water_logs')
    .select('glasses')
    .eq('user_id', userId)
    .eq('date', date)
    .single()
  return data?.glasses ?? 0
}

export async function setWater(userId, date, glasses) {
  await supabase
    .from('water_logs')
    .upsert({ user_id: userId, date, glasses })
}

// ─── WEIGHT ───────────────────────────────────────────────────────────────────

export async function getWeights(userId) {
  const { data } = await supabase
    .from('weight_logs')
    .select('date, weight')
    .eq('user_id', userId)
    .order('date', { ascending: true })
  if (!data) return {}
  return Object.fromEntries(data.map(r => [r.date, r.weight]))
}

export async function logWeight(userId, date, weight) {
  await supabase
    .from('weight_logs')
    .upsert({ user_id: userId, date, weight })
}
