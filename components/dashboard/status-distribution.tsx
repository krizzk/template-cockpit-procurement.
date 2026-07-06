'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Card } from '@/components/ui/card'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

const data = [
  { name: 'Approved', value: 45, fill: 'hsl(var(--color-primary))' },
  { name: 'Pending', value: 30, fill: 'hsl(var(--color-warning))' },
  { name: 'Rejected', value: 15, fill: 'hsl(var(--color-destructive))' },
  { name: 'Processing', value: 10, fill: 'hsl(var(--color-secondary))' },
]

export function StatusDistribution() {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="p-6 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">PR Status</h3>
          <p className="text-sm text-muted-foreground mt-1">Distribution</p>
        </div>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Download className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total PRs</p>
              <p className="text-2xl font-bold">{total}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <span className="font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
