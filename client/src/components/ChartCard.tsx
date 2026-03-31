import { motion } from 'framer-motion'

interface ChartCardProps {
  title: string
  subtitle?: string
  children: React.ReactNode
  delay?: number
  action?: React.ReactNode
  noPad?: boolean
}

export function ChartCard({ title, subtitle, children, delay = 0, action, noPad }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -2 }}
      className="glass-card overflow-hidden"
      style={{ padding: noPad ? 0 : undefined }}
    >
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <h3 className="text-white font-semibold font-heading text-[1.05rem] leading-tight">{title}</h3>
          {subtitle && <p className="text-gray-500 text-xs mt-0.5">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="px-5 pb-5">{children}</div>
    </motion.div>
  )
}
