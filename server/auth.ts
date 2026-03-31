import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import { db } from './db'
import { users } from './schema'
import { eq } from 'drizzle-orm'

const JWT_SECRET = process.env.JWT_SECRET || 'saasmetrics-secret-key-2024'

export function signToken(payload: { id: number; email: string; role: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as { id: number; email: string; role: string }
}

export interface AuthRequest extends Request {
  user?: { id: number; email: string; role: string }
}

export async function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const token = authHeader.slice(7)
  try {
    const decoded = verifyToken(token)
    // Verify user still exists
    const user = await db.select().from(users).where(eq(users.id, decoded.id)).get()
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }
    req.user = { id: user.id, email: user.email, role: user.role }
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
