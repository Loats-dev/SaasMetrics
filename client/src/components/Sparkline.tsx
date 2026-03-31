interface SparklineProps {
  data: number[]
  color?: string
  width?: number
  height?: number
}

export function Sparkline({ data, color = '#7c3aed', width = 80, height = 32 }: SparklineProps) {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const pad = 2
  const w = width - pad * 2
  const h = height - pad * 2

  const points = data.map((val, i) => {
    const x = pad + (i / (data.length - 1)) * w
    const y = pad + h - ((val - min) / range) * h
    return `${x},${y}`
  })

  const path = `M${points.join(' L')}`

  // Fill path
  const firstX = pad
  const lastX = pad + w
  const bottomY = pad + h
  const fillPath = `M${firstX},${bottomY} L${points.join(' L')} L${lastX},${bottomY} Z`

  const gradId = `spark-${color.replace('#', '')}-${Math.random().toString(36).slice(2)}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillPath} fill={`url(#${gradId})`} />
      <path d={path} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
