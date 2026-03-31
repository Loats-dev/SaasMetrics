import express from 'express'
import cors from 'cors'
import { initDb } from './db'
import { db } from './db'
import { users } from './schema'
import bcrypt from 'bcryptjs'
import { subscriptions, analytics } from './schema'
import routes from './routes'

const app = express()
const PORT = 3002

app.use(cors({
  origin: (origin, callback) => {
    // Allow any localhost or no origin
    if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
}))

app.use(express.json())

// Initialize DB
initDb()

// Auto-seed if empty
async function autoSeed() {
  const existing = await db.select().from(users).all()
  if (existing.length > 0) return

  console.log('🌱 Auto-seeding database...')
  const hashedPassword = await bcrypt.hash('password123', 10)

  const [admin] = await db.insert(users).values({
    email: 'admin@saasmetrics.com',
    password: hashedPassword,
    name: 'Admin User',
    role: 'admin',
  }).returning()

  const [user] = await db.insert(users).values({
    email: 'user@saasmetrics.com',
    password: hashedPassword,
    name: 'Regular User',
    role: 'user',
  }).returning()

  const periodEnd = new Date()
  periodEnd.setMonth(periodEnd.getMonth() + 1)

  await db.insert(subscriptions).values([
    { userId: admin.id, plan: 'business', status: 'active', currentPeriodEnd: periodEnd.toISOString() },
    { userId: user.id, plan: 'pro', status: 'active', currentPeriodEnd: periodEnd.toISOString() },
  ])

  const analyticsData = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const weekendFactor = [0, 6].includes(date.getDay()) ? 0.6 : 1

    const visits = Math.floor((800 + Math.random() * 400) * weekendFactor)
    const conversions = Math.floor(visits * (0.03 + Math.random() * 0.04))
    analyticsData.push({
      userId: admin.id,
      date: dateStr,
      visits,
      conversions,
      revenue: Math.round(conversions * (120 + Math.random() * 80) * 100) / 100,
      churnRate: Math.round((0.02 + Math.random() * 0.015) * 1000) / 1000,
    })

    const visits2 = Math.floor((200 + Math.random() * 150) * weekendFactor)
    const conversions2 = Math.floor(visits2 * (0.02 + Math.random() * 0.03))
    analyticsData.push({
      userId: user.id,
      date: dateStr,
      visits: visits2,
      conversions: conversions2,
      revenue: Math.round(conversions2 * (80 + Math.random() * 60) * 100) / 100,
      churnRate: Math.round((0.03 + Math.random() * 0.02) * 1000) / 1000,
    })
  }

  await db.insert(analytics).values(analyticsData)
  console.log('✅ Auto-seed complete')
}

autoSeed().catch(console.error)

app.use('/api', routes)

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
