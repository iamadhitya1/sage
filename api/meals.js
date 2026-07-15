import { neon } from '@neondatabase/serverless'
import { authenticate } from './_auth.js'

const sql = neon(process.env.DATABASE_URL)

export default async function handler(req, res) {
  let userId
  try { userId = await authenticate(req) } catch { return res.status(401).end() }

  if (req.method === 'GET') {
    const { date, startDate, endDate } = req.query
    if (startDate && endDate) {
      const rows = await sql`
        SELECT * FROM meals WHERE user_id = ${userId} AND date >= ${startDate} AND date <= ${endDate}
        ORDER BY date ASC, created_at ASC
      `
      return res.status(200).json(rows)
    }
    if (date) {
      const rows = await sql`
        SELECT * FROM meals WHERE user_id = ${userId} AND date = ${date} ORDER BY created_at ASC
      `
      return res.status(200).json(rows)
    }
    return res.status(400).json({ error: 'Missing date or range' })
  }

  if (req.method === 'POST') {
    const { date, name, time, cal, protein, carbs, fat } = req.body
    const rows = await sql`
      INSERT INTO meals (user_id, date, name, time, cal, protein, carbs, fat)
      VALUES (${userId}, ${date}, ${name}, ${time ?? null}, ${cal ?? 0}, ${protein ?? 0}, ${carbs ?? 0}, ${fat ?? 0})
      RETURNING *
    `
    return res.status(201).json(rows[0])
  }

  if (req.method === 'DELETE') {
    const { id } = req.query
    if (!id) return res.status(400).json({ error: 'Missing id' })
    await sql`DELETE FROM meals WHERE id = ${id} AND user_id = ${userId}`
    return res.status(200).json({ ok: true })
  }

  res.status(405).end()
}
