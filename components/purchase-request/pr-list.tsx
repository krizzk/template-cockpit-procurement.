'use client'

import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PR {
  id: number
  number: string
  requester: string
  department: string
  purpose: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  needBefore: string
  totalEst: string
  status: 'pending' | 'approved'
}

export function PurchaseRequestList() {
  const prs: PR[] = [
    {
      id: 1,
      number: 'PR-2024-001',
      requester: 'Sarah Wilson',
      department: 'IT',
      purpose: 'Office Computers',
      priority: 'high',
      needBefore: '2024-12-31',
      totalEst: '$12,500',
      status: 'pending',
    },
    {
      id: 2,
      number: 'PR-2024-002',
      requester: 'Michael Chen',
      department: 'Operations',
      purpose: 'Maintenance Supplies',
      priority: 'medium',
      needBefore: '2024-12-25',
      totalEst: '$3,200',
      status: 'approved',
    },
    {
      id: 3,
      number: 'PR-2024-003',
      requester: 'Emma Garcia',
      department: 'HR',
      purpose: 'Training Materials',
      priority: 'low',
      needBefore: '2025-01-15',
      totalEst: '$5,000',
      status: 'pending',
    },
  ]

  const priorityColors = {
    low: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    medium: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400',
    high: 'bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400',
    critical: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
  }

  const statusColors = {
    pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400',
    approved: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
  }

  return (
    <div className="space-y-3">
      {prs.map((pr) => (
        <Card
          key={pr.id}
          className="cursor-pointer hover:shadow-elevated transition-smooth"
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 grid grid-cols-2 md:grid-cols-7 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">PR #</p>
                  <p className="font-medium">{pr.number}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Requester</p>
                  <p className="font-medium text-sm">{pr.requester}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Department</p>
                  <p className="font-medium text-sm">{pr.department}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Purpose</p>
                  <p className="font-medium text-sm">{pr.purpose}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Priority</p>
                  <Badge
                    className={`mt-1 border ${priorityColors[pr.priority]}`}
                    variant="outline"
                  >
                    {pr.priority.charAt(0).toUpperCase() + pr.priority.slice(1)}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Est</p>
                  <p className="font-medium">{pr.totalEst}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge
                    className={`mt-1 border ${statusColors[pr.status]}`}
                    variant="outline"
                  >
                    {pr.status.charAt(0).toUpperCase() + pr.status.slice(1)}
                  </Badge>
                </div>
              </div>

              <Button size="sm" variant="ghost" className="ml-4">
                <Eye className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
