import { db, initDb } from './db'
import { users, subscriptions, analytics } from './schema'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'

async function seed() {
  initDb()

  // Check if already seeded
  const existingUsers = await db.select().from(users).all()
  if (existingUsers.length > 0) {
    console.log('✅ Database already seeded')
    return
  }

  const hashedPassword = await bcrypt.hash('password123', 10)

  // Create admin user
  const [admin] = await db.insert(users).values({
    email: 'admin@saasmetrics.com',
    password: hashedPassword,
    name: 'Admin User',
    role: 'admin',
  }).returning()

  // Create regular user
  const [user] = await db.insert(users).values({
    email: 'user@saasmetrics.com',
    password: hashedPassword,
    name: 'Regular User',
    role: 'user',
  }).returning()

  console.log('✅ Users created')

  // Create subscriptions
  const periodEnd = new Date()
  periodEnd.setMonth(periodEnd.getMonth() + 1)
  const periodEndStr = periodEnd.toISOString()

  await db.insert(subscriptions).values([
    {
      userId: admin.id,
      plan: 'business',
      status: 'active',
      currentPeriodEnd: periodEndStr,
    },
    {
      userId: user.id,
      plan: 'pro',
      status: 'active',
      currentPeriodEnd: periodEndStr,
    },
  ])

  console.log('✅ Subscriptions created')

  // Seed 30 days of analytics data
  const adminAnalytics = []
  const userAnalytics = []

  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    // Admin gets higher numbers (larger company)
    const baseVisits = 800 + Math.floor(Math.random() * 400)
    const weekendFactor = [0, 6].includes(date.getDay()) ? 0.6 : 1
    const visits = Math.floor(baseVisits * weekendFactor)
    const convRate = 0.03 + Math.random() * 0.04
    const conversions = Math.floor(visits * convRate)
    const revenue = conversions * (120 + Math.random() * 80)
    const churnRate = 0.02 + Math.random() * 0.015

    adminAnalytics.push({
      userId: admin.id,
      date: dateStr,
      visits,
      conversions,
      revenue: Math.round(revenue * 100) / 100,
      churnRate: Math.round(churnRate * 1000) / 1000,
    })

    // User gets lower numbers
    const baseVisits2 = 200 + Math.floor(Math.random() * 150)
    const visits2 = Math.floor(baseVisits2 * weekendFactor)
    const convRate2 = 0.02 + Math.random() * 0.03
    const conversions2 = Math.floor(visits2 * convRate2)
    const revenue2 = conversions2 * (80 + Math.random() * 60)
    const churnRate2 = 0.03 + Math.random() * 0.02

    userAnalytics.push({
      userId: user.id,
      date: dateStr,
      visits: visits2,
      conversions: conversions2,
      revenue: Math.round(revenue2 * 100) / 100,
      churnRate: Math.round(churnRate2 * 1000) / 1000,
    })
  }

  await db.insert(analytics).values([...adminAnalytics, ...userAnalytics])

  console.log('✅ Analytics data seeded (30 days)')
  console.log('')
  console.log('🎉 Seed complete!')
  console.log('   admin@saasmetrics.com / password123')
  console.log('   user@saasmetrics.com / password123')
}

seed().catch(console.error).finally(() => process.exit(0))
