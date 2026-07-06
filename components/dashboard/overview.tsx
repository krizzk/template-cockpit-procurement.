'use client'

import { StatCard } from '@/components/dashboard/stat-card'
import { ProcurementChart } from '@/components/dashboard/procurement-chart'
import { StatusDistribution } from '@/components/dashboard/status-distribution'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DashboardOverview() {
  const stats = [
    {
      label: 'Pending PRs',
      value: '12',
      trend: 2,
      highlight: true,
    },
    {
      label: 'Pending POs',
      value: '8',
      trend: -1,
    },
    {
      label: 'Outstanding Del',
      value: '5',
      trend: 0,
    },
    {
      label: 'Waiting Match',
      value: '3',
      trend: 1,
    },
    {
      label: 'Waiting Finance',
      value: '6',
      trend: 1,
    },
    {
      label: 'Urgent Request',
      value: '2',
      trend: 2,
      highlight: true,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} highlight={stat.highlight} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProcurementChart />
        </div>
        <div>
          <StatusDistribution />
        </div>
      </div>
    </div>
  )
}
