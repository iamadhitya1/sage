import { neon } from '@neondatabase/serverless'
import { authenticate } from './_auth.js'

const sql = neon(process.env.DATABASE_URL)

export default async function handler(req, res) {
  let userId
  try { userId = await authenticate(req) } catch { return res.status(401).end() }

  if (req.method === 'GET') {
    const rows = await sql`SELECT date, weight FROM weight_logs WHERE user_id = ${userId} ORDER BY date ASC`
    const result = Object.fromEntries(rows.map(r => [String(r.date).split('T')[0], Number(r.weight)]))
    return res.status(200).json(result)
  }

  if (req.method === 'POST') {
    const { date, weight } = req.body
    await sql`
      INSERT INTO weight_logs (user_id, date, weight) VALUES (${userId}, ${date}, ${weight})
      ON CONFLICT (user_id, date) DO UPDATE SET weight = ${weight}
    `
    return res.status(200).json({ ok: true })
  }

  res.status(405).end()
}
