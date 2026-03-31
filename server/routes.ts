import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { db } from './db'
import { users, subscriptions, analytics } from './schema'
import { eq, and, gte, desc } from 'drizzle-orm'
import { signToken, authenticate, AuthRequest } from './auth'

const router = Router()

// POST /api/auth/login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    const user = await db.select().from(users).where(eq(users.email, email)).get()
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role })
    return res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/auth/register
router.post('/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Name, email, and password required' })
    }

    const existing = await db.select().from(users).where(eq(users.email, email)).get()
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' })
    }

    const hashed = await bcrypt.hash(password, 10)
    const [user] = await db.insert(users).values({
      email,
      password: hashed,
      name,
      role: 'user',
    }).returning()

    // Create free subscription
    const periodEnd = new Date()
    periodEnd.setMonth(periodEnd.getMonth() + 1)
    await db.insert(subscriptions).values({
      userId: user.id,
      plan: 'free',
      status: 'active',
      currentPeriodEnd: periodEnd.toISOString(),
    })

    // Seed some analytics for new user
    const analyticsData = []
    for (let i = 29; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const visits = Math.floor(50 + Math.random() * 100)
      const conversions = Math.floor(visits * (0.01 + Math.random() * 0.02))
      analyticsData.push({
        userId: user.id,
        date: dateStr,
        visits,
        conversions,
        revenue: Math.round(conversions * 40 * 100) / 100,
        churnRate: Math.round((0.04 + Math.random() * 0.02) * 1000) / 1000,
      })
    }
    await db.insert(analytics).values(analyticsData)

    const token = signToken({ id: user.id, email: user.email, role: user.role })
    return res.status(201).json({
      token,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/me
router.get('/me', authenticate, async (req: AuthRequest, res) => {
  try {
    const user = await db.select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      createdAt: users.createdAt,
    }).from(users).where(eq(users.id, req.user!.id)).get()
    return res.json(user)
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
})

// PUT /api/me
router.put('/me', authenticate, async (req: AuthRequest, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body
    const userId = req.user!.id

    const user = await db.select().from(users).where(eq(users.id, userId)).get()
    if (!user) return res.status(404).json({ error: 'User not found' })

    const updates: Partial<{ name: string; email: string; password: string }> = {}

    if (name) updates.name = name
    if (email && email !== user.email) {
      const existing = await db.select().from(users).where(eq(users.email, email)).get()
      if (existing) return res.status(409).json({ error: 'Email already taken' })
      updates.email = email
    }

    if (newPassword) {
      if (!currentPassword) return res.status(400).json({ error: 'Current password required' })
      const valid = await bcrypt.compare(currentPassword, user.password)
      if (!valid) return res.status(401).json({ error: 'Current password incorrect' })
      updates.password = await bcrypt.hash(newPassword, 10)
    }

    if (Object.keys(updates).length === 0) {
      return res.json({ message: 'No changes' })
    }

    const [updated] = await db.update(users).set(updates).where(eq(users.id, userId)).returning()
    return res.json({ id: updated.id, email: updated.email, name: updated.name, role: updated.role })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// DELETE /api/me
router.delete('/me', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id
    await db.delete(analytics).where(eq(analytics.userId, userId))
    await db.delete(subscriptions).where(eq(subscriptions.userId, userId))
    await db.delete(users).where(eq(users.id, userId))
    return res.json({ message: 'Account deleted' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/analytics
router.get('/analytics', authenticate, async (req: AuthRequest, res) => {
  try {
    const range = parseInt(req.query.range as string) || 30
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - range)
    const startDateStr = startDate.toISOString().split('T')[0]

    const data = await db.select()
      .from(analytics)
      .where(and(
        eq(analytics.userId, req.user!.id),
        gte(analytics.date, startDateStr)
      ))
      .orderBy(analytics.date)
      .all()

    return res.json(data)
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/analytics/summary
router.get('/analytics/summary', authenticate, async (req: AuthRequest, res) => {
  try {
    const allData = await db.select()
      .from(analytics)
      .where(eq(analytics.userId, req.user!.id))
      .orderBy(analytics.date)
      .all()

    if (allData.length === 0) {
      return res.json({
        totalRevenue: 0,
        activeUsers: 0,
        conversionRate: 0,
        churnRate: 0,
        revenueTrend: 0,
        usersTrend: 0,
        conversionTrend: 0,
        churnTrend: 0,
      })
    }

    const recent = allData.slice(-30)
    const prev = allData.slice(-60, -30)

    const sum = (arr: typeof allData, key: keyof typeof allData[0]) =>
      arr.reduce((acc, row) => acc + (Number(row[key]) || 0), 0)

    const avg = (arr: typeof allData, key: keyof typeof allData[0]) =>
      arr.length ? sum(arr, key) / arr.length : 0

    const totalRevenue = sum(recent, 'revenue')
    const prevRevenue = sum(prev, 'revenue')
    const activeUsers = Math.round(avg(recent, 'visits'))
    const prevUsers = Math.round(avg(prev, 'visits'))
    const conversionRate = avg(recent, 'conversions') / (avg(recent, 'visits') || 1) * 100
    const prevConvRate = avg(prev, 'conversions') / (avg(prev, 'visits') || 1) * 100
    const churnRate = avg(recent, 'churnRate') * 100
    const prevChurnRate = avg(prev, 'churnRate') * 100

    const trend = (curr: number, prev: number) =>
      prev === 0 ? 0 : Math.round(((curr - prev) / prev) * 100 * 10) / 10

    return res.json({
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      activeUsers,
      conversionRate: Math.round(conversionRate * 100) / 100,
      churnRate: Math.round(churnRate * 100) / 100,
      revenueTrend: trend(totalRevenue, prevRevenue),
      usersTrend: trend(activeUsers, prevUsers),
      conversionTrend: trend(conversionRate, prevConvRate),
      churnTrend: trend(churnRate, prevChurnRate),
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/subscription
router.get('/subscription', authenticate, async (req: AuthRequest, res) => {
  try {
    const sub = await db.select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, req.user!.id))
      .get()
    return res.json(sub || { plan: 'free', status: 'active' })
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
})

// PUT /api/subscription
router.put('/subscription', authenticate, async (req: AuthRequest, res) => {
  try {
    const { plan } = req.body
    if (!['free', 'pro', 'business'].includes(plan)) {
      return res.status(400).json({ error: 'Invalid plan' })
    }

    const userId = req.user!.id
    const periodEnd = new Date()
    periodEnd.setMonth(periodEnd.getMonth() + 1)

    const existing = await db.select().from(subscriptions).where(eq(subscriptions.userId, userId)).get()

    if (existing) {
      const [updated] = await db.update(subscriptions)
        .set({ plan, currentPeriodEnd: periodEnd.toISOString(), updatedAt: new Date().toISOString() })
        .where(eq(subscriptions.userId, userId))
        .returning()
      return res.json(updated)
    } else {
      const [created] = await db.insert(subscriptions).values({
        userId,
        plan,
        status: 'active',
        currentPeriodEnd: periodEnd.toISOString(),
      }).returning()
      return res.json(created)
    }
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
})

export default router
