import { neon } from '@neondatabase/serverless'
import { authenticate } from './_auth.js'

const sql = neon(process.env.DATABASE_URL)

export default async function handler(req, res) {
  let userId
  try { userId = await authenticate(req) } catch { return res.status(401).end() }

  if (req.method === 'GET') {
    const rows = await sql`SELECT * FROM profiles WHERE user_id = ${userId}`
    if (!rows[0]) return res.status(200).json(null)
    const p = rows[0]
    return res.status(200).json({
      ...p,
      isPremium: p.is_premium,
      weightUnit: p.weight_unit,
    })
  }

  if (req.method === 'POST') {
    const b = req.body
    const rows = await sql`
      INSERT INTO profiles (user_id, name, goal, cal, protein, carbs, fat, water, weight, is_premium, weight_unit, updated_at)
      VALUES (${userId}, ${b.name ?? null}, ${b.goal ?? 'maintain'}, ${b.cal ?? 2100},
              ${b.protein ?? 160}, ${b.carbs ?? 200}, ${b.fat ?? 65}, ${b.water ?? 8},
              ${b.weight ?? null}, ${b.isPremium ?? false}, ${b.weightUnit ?? 'kg'}, NOW())
      ON CONFLICT (user_id) DO UPDATE SET
        name = EXCLUDED.name, goal = EXCLUDED.goal, cal = EXCLUDED.cal,
        protein = EXCLUDED.protein, carbs = EXCLUDED.carbs, fat = EXCLUDED.fat,
        water = EXCLUDED.water, weight = EXCLUDED.weight, is_premium = EXCLUDED.is_premium,
        weight_unit = EXCLUDED.weight_unit, updated_at = NOW()
      RETURNING *
    `
    const p = rows[0]
    return res.status(200).json({ ...p, isPremium: p.is_premium, weightUnit: p.weight_unit })
  }

  res.status(405).end()
}
