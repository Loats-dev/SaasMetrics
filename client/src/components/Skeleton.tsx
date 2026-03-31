interface SkeletonProps {
  className?: string
  style?: React.CSSProperties
}

export function Skeleton({ className = '', style }: SkeletonProps) {
  return <div className={`skeleton ${className}`} style={style} />
}

export function KPICardSkeleton() {
  return (
    <div className="glass-card-static p-5">
      <div className="flex items-start justify-between mb-4">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <Skeleton className="w-14 h-6 rounded-full" />
      </div>
      <Skeleton className="w-24 h-3 mb-2" />
      <Skeleton className="w-32 h-8 mb-2" />
      <Skeleton className="w-20 h-2.5" />
    </div>
  )
}

export function ChartSkeleton({ height = 280 }: { height?: number }) {
  return (
    <div className="glass-card-static p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <Skeleton className="w-36 h-5 mb-2" />
          <Skeleton className="w-24 h-3.5" />
        </div>
      </div>
      <Skeleton style={{ height }} />
    </div>
  )
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-2">
          <Skeleton className="w-5 h-4" />
          <Skeleton className="flex-1 h-4" />
          <Skeleton className="w-20 h-4" />
          <Skeleton className="w-16 h-4" />
          <Skeleton className="w-12 h-4" />
        </div>
      ))}
    </div>
  )
}
