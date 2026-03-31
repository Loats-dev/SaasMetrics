import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { CountUp } from './CountUp'
import { Sparkline } from './Sparkline'

interface KPICardProps {
  title: string
  value: string
  rawValue?: number
  prefix?: string
  suffix?: string
  decimals?: number
  trend: number
  icon: React.ReactNode
  color: 'purple' | 'cyan' | 'green' | 'orange'
  delay?: number
  sparkData?: number[]
  loading?: boolean
}

const colorMap = {
  purple: {
    bg: 'rgba(124, 58, 237, 0.12)',
    border: 'rgba(124, 58, 237, 0.25)',
    icon: '#7c3aed',
    spark: '#7c3aed',
    glow: 'rgba(124, 58, 237, 0.08)',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, transparent 60%)',
  },
  cyan: {
    bg: 'rgba(6, 182, 212, 0.12)',
    border: 'rgba(6, 182, 212, 0.25)',
    icon: '#06b6d4',
    spark: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.08)',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15) 0%, transparent 60%)',
  },
  green: {
    bg: 'rgba(34, 197, 94, 0.12)',
    border: 'rgba(34, 197, 94, 0.25)',
    icon: '#22c55e',
    spark: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.08)',
    gradient: 'linear-gradient(135deg, rgba(34,197,94,0.15) 0%, transparent 60%)',
  },
  orange: {
    bg: 'rgba(249, 115, 22, 0.12)',
    border: 'rgba(249, 115, 22, 0.25)',
    icon: '#f97316',
    spark: '#f97316',
    glow: 'rgba(249, 115, 22, 0.08)',
    gradient: 'linear-gradient(135deg, rgba(249,115,22,0.15) 0%, transparent 60%)',
  },
}

export function KPICard({
  title, value, rawValue, prefix = '', suffix = '', decimals = 0,
  trend, icon, color, delay = 0, sparkData, loading = false,
}: KPICardProps) {
  const colors = colorMap[color]
  const isPositive = trend >= 0
  const isChurn = title.toLowerCase().includes('churn')
  const isGood = isChurn ? !isPositive : isPositive

  if (loading) {
    return (
      <div className="glass-card-static p-5 h-[160px]">
        <div className="skeleton w-10 h-10 rounded-xl mb-4" />
        <div className="skeleton w-24 h-3 mb-2" />
        <div className="skeleton w-28 h-7" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -3, boxShadow: `0 16px 48px ${colors.glow}` }}
      className="glass-card p-5 relative overflow-hidden cursor-default"
      style={{ boxShadow: `0 4px 24px ${colors.glow}` }}
    >
      {/* Background gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
        style={{ background: colors.gradient, borderRadius: '50%', transform: 'translate(30%, -30%)' }} />

      <div className="flex items-start justify-between mb-3">
        <div
          className="p-2.5 rounded-xl"
          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
        >
          <span style={{ color: colors.icon }}>{icon}</span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <div
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
              isGood ? 'text-green-400' : 'text-red-400'
            }`}
            style={{ background: isGood ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)' }}
          >
            {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(trend)}%
          </div>
          {sparkData && sparkData.length > 1 && (
            <Sparkline data={sparkData} color={colors.spark} width={72} height={28} />
          )}
        </div>
      </div>

      <div>
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
        <p className="text-[1.6rem] font-bold text-white font-heading leading-none">
          {rawValue !== undefined ? (
            <CountUp
              end={rawValue}
              prefix={prefix}
              suffix={suffix}
              decimals={decimals}
              duration={1200}
            />
          ) : value}
        </p>
        <p className="text-gray-600 text-xs mt-1.5">vs prev 30 days</p>
      </div>
    </motion.div>
  )
}
