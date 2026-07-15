import { neon } from '@neondatabase/serverless'
import { authenticate } from './_auth.js'

const sql = neon(process.env.DATABASE_URL)

export default async function handler(req, res) {
  let userId
  try { userId = await authenticate(req) } catch { return res.status(401).end() }

  if (req.method === 'GET') {
    const { date } = req.query
    if (!date) return res.status(400).json({ error: 'Missing date' })
    const rows = await sql`SELECT glasses FROM water_logs WHERE user_id = ${userId} AND date = ${date}`
    return res.status(200).json({ glasses: rows[0]?.glasses ?? 0 })
  }

  if (req.method === 'POST') {
    const { date, glasses } = req.body
    await sql`
      INSERT INTO water_logs (user_id, date, glasses) VALUES (${userId}, ${date}, ${glasses})
      ON CONFLICT (user_id, date) DO UPDATE SET glasses = ${glasses}
    `
    return res.status(200).json({ ok: true })
  }

  res.status(405).end()
}
