'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  trend?: number
  icon?: React.ReactNode
  highlight?: boolean
}

export function StatCard({ label, value, trend, icon, highlight }: StatCardProps) {
  const trendPositive = trend && trend > 0
  const trendNeutral = trend === 0

  return (
    <div
      className={cn(
        'p-5 rounded-lg border transition-colors',
        highlight
          ? 'bg-primary/5 border-primary/30 hover:border-primary/50'
          : 'bg-card border-border hover:border-muted-foreground/50'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-2xl md:text-3xl font-bold mt-1.5">{value}</p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2 text-xs">
              {trendPositive ? (
                <>
                  <TrendingUp className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary font-medium">+{trend}%</span>
                </>
              ) : trend < 0 ? (
                <>
                  <TrendingDown className="w-3.5 h-3.5 text-destructive" />
                  <span className="text-destructive font-medium">{trend}%</span>
                </>
              ) : (
                <span className="text-muted-foreground">No change</span>
              )}
            </div>
          )}
        </div>
        {icon && <div className="text-muted-foreground/70 flex-shrink-0">{icon}</div>}
      </div>
    </div>
  )
}
