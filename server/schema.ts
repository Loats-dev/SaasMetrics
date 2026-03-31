import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role', { enum: ['admin', 'user'] }).notNull().default('user'),
  createdAt: text('created_at').notNull().default(sql`(datetime('now'))`),
})

export const subscriptions = sqliteTable('subscriptions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  plan: text('plan', { enum: ['free', 'pro', 'business'] }).notNull().default('free'),
  status: text('status').notNull().default('active'),
  currentPeriodEnd: text('current_period_end'),
  updatedAt: text('updated_at').notNull().default(sql`(datetime('now'))`),
})

export const analytics = sqliteTable('analytics', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  date: text('date').notNull(),
  visits: integer('visits').notNull().default(0),
  conversions: integer('conversions').notNull().default(0),
  revenue: real('revenue').notNull().default(0),
  churnRate: real('churn_rate').notNull().default(0),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Subscription = typeof subscriptions.$inferSelect
export type Analytics = typeof analytics.$inferSelect
