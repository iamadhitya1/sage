import { verifyToken } from '@clerk/backend'

export async function authenticate(req) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) {
    const err = new Error('Unauthorized')
    err.status = 401
    throw err
  }
  const payload = await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY })
  return payload.sub
}
