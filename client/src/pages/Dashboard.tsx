import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { DollarSign, Users, TrendingUp, UserMinus, Globe, ShoppingCart, FileText, Eye } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { api, User } from '../lib/api'
import { KPICard } from '../components/KPICard'
import { ChartCard } from '../components/ChartCard'
import { KPICardSkeleton } from '../components/Skeleton'

const ACTIVITY_FEED = [
  { id: 1, type: 'signup', user: 'alex.morgan@techstartup.io', time: '2m ago', icon: Users, color: '#22c55e' },
  { id: 2, type: 'upgrade', user: 'david.kim@growth.co', time: '14m ago', icon: TrendingUp, color: '#7c3aed', detail: '→ Pro Plan' },
  { id: 3, type: 'purchase', user: 'nina.ross@buildly.com', time: '31m ago', icon: ShoppingCart, color: '#06b6d4', detail: '$149' },
  { id: 4, type: 'signup', user: 'james.wu@saasco.io', time: '1h ago', icon: Users, color: '#22c55e' },
  { id: 5, type: 'pageview', user: '/pricing viewed', time: '1h ago', icon: Eye, color: '#f97316', detail: '847 times' },
  { id: 6, type: 'purchase', user: 'sara.black@launchpad.dev', time: '2h ago', icon: ShoppingCart, color: '#06b6d4', detail: '$49' },
  { id: 7, type: 'upgrade', user: 'tom.chen@scalehq.co', time: '3h ago', icon: TrendingUp, color: '#7c3aed', detail: '→ Business' },
]

const TOP_PAGES = [
  { page: '/dashboard', visits: 12_840, bounce: '18%', avg: '4m 22s', change: '+12%', up: true },
  { page: '/analytics', visits: 9_203, bounce: '22%', avg: '6m 41s', change: '+8%', up: true },
  { page: '/pricing', visits: 7_551, bounce: '38%', avg: '2m 10s', change: '+31%', up: true },
  { page: '/docs/api', visits: 4_920, bounce: '15%', avg: '8m 03s', change: '+5%', up: true },
  { page: '/blog/saas-metrics', visits: 3_100, bounce: '62%', avg: '1m 48s', change: '-4%', up: false },
]

const GradientTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card-static px-4 py-3 text-sm" style={{ border: '1px solid rgba(124,58,237,0.3)' }}>
      <p className="text-gray-400 text-xs mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="font-semibold" style={{ color: p.color || 'white' }}>
          {p.name === 'revenue' ? `$${Number(p.value).toLocaleString()}` : p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

interface DashboardProps { user: User }

export function Dashboard({ user }: DashboardProps) {
  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['analytics-summary'],
    queryFn: api.getAnalyticsSummary,
  })

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['analytics', 30],
    queryFn: () => api.getAnalytics(30),
  })

  const loading = summaryLoading || analyticsLoading

  const chartData = analytics?.map(row => ({
    date: new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    revenue: row.revenue,
    visits: row.visits,
  })) || []

  const sparkRevenue = analytics?.map(r => r.revenue) || []
  const sparkUsers = analytics?.map(r => r.visits) || []
  const sparkConv = analytics?.map(r => r.conversions / Math.max(r.visits, 1) * 100) || []
  const sparkChurn = analytics?.map(r => r.churnRate * 100) || []

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-extrabold text-white font-heading">
          Good {getGreeting()}, {user.name.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Here's what's happening across your SaaS today.</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <KPICardSkeleton key={i} />)
        ) : (
          <>
            <KPICard
              title="Total Revenue"
              rawValue={summary?.totalRevenue ?? 0}
              prefix="$"
              decimals={0}
              value=""
              trend={summary?.revenueTrend ?? 0}
              icon={<DollarSign size={19} />}
              color="purple"
              delay={0}
              sparkData={sparkRevenue}
            />
            <KPICard
              title="Active Users"
              rawValue={summary?.activeUsers ?? 0}
              decimals={0}
              value=""
              trend={summary?.usersTrend ?? 0}
              icon={<Users size={19} />}
              color="cyan"
              delay={0.08}
              sparkData={sparkUsers}
            />
            <KPICard
              title="Conversion Rate"
              rawValue={summary?.conversionRate ?? 0}
              suffix="%"
              decimals={2}
              value=""
              trend={summary?.conversionTrend ?? 0}
              icon={<TrendingUp size={19} />}
              color="green"
              delay={0.16}
              sparkData={sparkConv}
            />
            <KPICard
              title="Churn Rate"
              rawValue={summary?.churnRate ?? 0}
              suffix="%"
              decimals={2}
              value=""
              trend={summary?.churnTrend ?? 0}
              icon={<UserMinus size={19} />}
              color="orange"
              delay={0.24}
              sparkData={sparkChurn}
            />
          </>
        )}
      </div>

      {/* Revenue chart + Activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-2">
          <ChartCard title="Revenue Over Time" subtitle="Last 30 days" delay={0.3}>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                <YAxis tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<GradientTooltip />} />
                <Area type="monotoneX" dataKey="revenue" stroke="#7c3aed" strokeWidth={2.5}
                  fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Activity Feed */}
        <ChartCard title="Recent Activity" subtitle="Live events" delay={0.35}>
          <div className="space-y-0 -mx-1">
            {ACTIVITY_FEED.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-start gap-3 px-1 py-2.5 rounded-lg hover:bg-white/3 transition-colors group"
                >
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${item.color}15` }}>
                    <Icon size={13} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 text-xs leading-tight truncate">{item.user}</p>
                    {item.detail && <p className="text-gray-600 text-xs mt-0.5">{item.detail}</p>}
                  </div>
                  <span className="text-gray-600 text-[10px] shrink-0">{item.time}</span>
                </motion.div>
              )
            })}
          </div>
        </ChartCard>
      </div>

      {/* Top Pages table */}
      <ChartCard
        title="Top Pages"
        subtitle="Most visited in the last 30 days"
        delay={0.4}
        action={
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Globe size={13} />
            <span>All pages</span>
          </div>
        }
      >
        <div className="overflow-x-auto -mx-1">
          <table className="w-full text-sm min-w-[500px]">
            <thead>
              <tr className="border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                {['Page', 'Visits', 'Bounce Rate', 'Avg Time', '30d Change'].map(h => (
                  <th key={h} className="text-left text-gray-600 text-xs font-semibold uppercase tracking-wider pb-3 pr-4 first:pl-1">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_PAGES.map((row, i) => (
                <motion.tr
                  key={row.page}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="border-b hover:bg-white/2 transition-colors"
                  style={{ borderColor: 'rgba(255,255,255,0.03)' }}
                >
                  <td className="py-3 pr-4 pl-1">
                    <div className="flex items-center gap-2">
                      <FileText size={13} className="text-gray-600 shrink-0" />
                      <span className="text-gray-300 font-mono text-xs">{row.page}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-white font-semibold">{row.visits.toLocaleString()}</td>
                  <td className="py-3 pr-4 text-gray-400">{row.bounce}</td>
                  <td className="py-3 pr-4 text-gray-400">{row.avg}</td>
                  <td className="py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${row.up ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                      {row.change}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
