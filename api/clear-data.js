import { neon } from '@neondatabase/serverless'
import { authenticate } from './_auth.js'

const sql = neon(process.env.DATABASE_URL)

export default async function handler(req, res) {
  if (req.method !== 'DELETE') return res.status(405).end()

  let userId
  try { userId = await authenticate(req) } catch { return res.status(401).end() }

  await Promise.all([
    sql`DELETE FROM meals WHERE user_id = ${userId}`,
    sql`DELETE FROM water_logs WHERE user_id = ${userId}`,
    sql`DELETE FROM weight_logs WHERE user_id = ${userId}`,
  ])

  res.status(200).json({ ok: true })
}
