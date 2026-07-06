'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts'
import { Card } from '@/components/ui/card'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

const data = [
  { time: '1AM', requests: 18, baseline: 12 },
  { time: '2AM', requests: 16, baseline: 12 },
  { time: '3AM', requests: 20, baseline: 12 },
  { time: '4AM', requests: 19, baseline: 12 },
  { time: '5AM', requests: 22, baseline: 12 },
  { time: '6AM', requests: 21, baseline: 12 },
  { time: '7AM', requests: 24, baseline: 12 },
]

export function ProcurementChart() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Purchase Requests Trend</h3>
          <p className="text-sm text-muted-foreground mt-1">Last 7 hours activity</p>
        </div>
        <Button size="icon" variant="ghost" className="h-9 w-9">
          <Download className="w-4 h-4" />
        </Button>
      </div>
      
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" vertical={false} />
          <XAxis dataKey="time" stroke="hsl(var(--color-muted-foreground))" style={{ fontSize: '12px' }} />
          <YAxis stroke="hsl(var(--color-muted-foreground))" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--color-card))',
              border: '1px solid hsl(var(--color-border))',
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'hsl(var(--color-foreground))' }}
          />
          <Bar dataKey="baseline" fill="hsl(var(--color-muted))" opacity={0.3} radius={[4, 4, 0, 0]} />
          <Line type="monotone" dataKey="requests" stroke="hsl(var(--color-primary))" strokeWidth={3} dot={{ fill: 'hsl(var(--color-primary))', r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  )
}
