import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { Download, Calendar } from 'lucide-react'
import { api, AnalyticsRow } from '../lib/api'
import { ChartCard } from '../components/ChartCard'
import { ChartSkeleton } from '../components/Skeleton'
import { useToast } from '../components/Toast'

const ranges = [
  { label: '7D', value: 7 },
  { label: '30D', value: 30 },
  { label: '90D', value: 90 },
]

const RichTooltip = ({ active, payload, label, valuePrefix = '', valueSuffix = '' }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-card-static px-4 py-3 text-sm min-w-[130px]"
      style={{ border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      <p className="text-gray-500 text-xs mb-2 flex items-center gap-1"><Calendar size={10} />{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color || p.stroke || '#7c3aed' }} />
          <p className="font-semibold text-white text-sm">
            {valuePrefix}{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}{valueSuffix}
          </p>
        </div>
      ))}
    </div>
  )
}

function exportCSV(data: AnalyticsRow[], range: number) {
  const headers = ['Date', 'Visits', 'Conversions', 'Revenue ($)', 'Churn Rate (%)']
  const rows = data.map(r => [
    r.date,
    r.visits,
    r.conversions,
    r.revenue.toFixed(2),
    (r.churnRate * 100).toFixed(3),
  ])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `saasmetrics-analytics-${range}d-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export function Analytics() {
  const [range, setRange] = useState(30)
  const { toast } = useToast()

  const { data: analytics, isLoading } = useQuery({
    queryKey: ['analytics', range],
    queryFn: () => api.getAnalytics(range),
  })

  const chartData = analytics?.map(row => ({
    date: new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    visits: row.visits,
    conversions: row.conversions,
    revenue: row.revenue,
  })) || []

  const totalVisits = analytics?.reduce((a, r) => a + r.visits, 0) || 0
  const totalConversions = analytics?.reduce((a, r) => a + r.conversions, 0) || 0
  const totalRevenue = analytics?.reduce((a, r) => a + r.revenue, 0) || 0
  const avgConvRate = totalVisits ? (totalConversions / totalVisits * 100) : 0

  const RangePicker = () => (
    <div className="flex rounded-xl p-1 gap-0.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
      {ranges.map(r => (
        <button
          key={r.value}
          onClick={() => setRange(r.value)}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
          style={range === r.value
            ? { background: '#7c3aed', color: 'white' }
            : { color: '#6b7280' }
          }
        >
          {r.label}
        </button>
      ))}
    </div>
  )

  const handleExport = () => {
    if (!analytics?.length) return
    exportCSV(analytics, range)
    toast(`Exported ${analytics.length} rows as CSV`, 'success')
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-white font-heading">Analytics</h1>
          <p className="text-gray-500 mt-1 text-sm">Deep-dive into your funnel and revenue data</p>
        </div>
        <div className="flex items-center gap-3">
          <RangePicker />
          <button
            onClick={handleExport}
            disabled={!analytics?.length}
            className="btn-secondary text-sm py-2 px-4"
            style={{ background: 'rgba(6,182,212,0.1)', borderColor: 'rgba(6,182,212,0.25)', color: '#06b6d4' }}
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </motion.div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        {[
          { label: 'Total Visits', value: totalVisits.toLocaleString(), color: '#06b6d4', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.2)' },
          { label: 'Total Conversions', value: totalConversions.toLocaleString(), color: '#7c3aed', bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.2)' },
          { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}`, color: '#22c55e', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)' },
          { label: 'Conv. Rate', value: `${avgConvRate.toFixed(2)}%`, color: '#f97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -2 }}
            className="glass-card p-4"
            style={{ border: `1px solid ${stat.border}` }}
          >
            <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">{stat.label}</p>
            <p className="text-2xl font-extrabold font-heading" style={{ color: stat.color }}>
              {isLoading ? <span className="skeleton inline-block w-20 h-7 rounded" /> : stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {Array.from({ length: 3 }).map((_, i) => <ChartSkeleton key={i} height={220} />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            {/* Visits line chart */}
            <ChartCard title="Visits Over Time" subtitle={`Last ${range} days`} delay={0.2}>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <defs>
                    <linearGradient id="visitStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip content={<RichTooltip />} />
                  <Line type="monotoneX" dataKey="visits" stroke="url(#visitStroke)" strokeWidth={2.5}
                    dot={false} activeDot={{ r: 5, fill: '#06b6d4', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Conversions bar chart */}
            <ChartCard title="Daily Conversions" subtitle={`Last ${range} days`} delay={0.28}>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData} barSize={range <= 7 ? 28 : range <= 30 ? 12 : 5}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity={1} />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.4} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip content={<RichTooltip />} />
                  <Bar dataKey="conversions" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Revenue area chart */}
          <ChartCard title="Revenue Trend" subtitle={`${range}-day revenue with momentum curve`} delay={0.36}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="60%" stopColor="#06b6d4" stopOpacity={0.1} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="revLineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<RichTooltip valuePrefix="$" />} />
                <Area type="monotoneX" dataKey="revenue" stroke="url(#revLineGrad)" strokeWidth={2.5}
                  fill="url(#revAreaGrad)" dot={false}
                  activeDot={{ r: 5, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </>
      )}
    </div>
  )
}
