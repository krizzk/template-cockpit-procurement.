'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type ActivityType = 'pr_created' | 'po_created' | 'gr_received' | 'invoice_registered' | 'approval' | 'rejected'

interface Activity {
  id: number
  type: ActivityType
  title: string
  description: string
  timestamp: string
  user: string
  avatar: string
}

export function RecentActivities() {
  const activities: Activity[] = [
    {
      id: 1,
      type: 'pr_created',
      title: 'PR Created',
      description: 'Purchase Request PR-2024-105 created for Office Supplies',
      timestamp: '2 hours ago',
      user: 'Sarah Wilson',
      avatar: 'SW',
    },
    {
      id: 2,
      type: 'po_created',
      title: 'PO Created',
      description: 'Purchase Order PO-2024-089 generated from PR-2024-104',
      timestamp: '4 hours ago',
      user: 'Michael Chen',
      avatar: 'MC',
    },
    {
      id: 3,
      type: 'approval',
      title: 'Approved',
      description: 'PO-2024-088 approved by Finance Director',
      timestamp: '6 hours ago',
      user: 'David Brown',
      avatar: 'DB',
    },
    {
      id: 4,
      type: 'gr_received',
      title: 'Goods Received',
      description: 'GR-2024-078 recorded for PO-2024-087 from Vendor XYZ',
      timestamp: '1 day ago',
      user: 'Emma Garcia',
      avatar: 'EG',
    },
    {
      id: 5,
      type: 'invoice_registered',
      title: 'Invoice Registered',
      description: 'Vendor Invoice INV-2024-512 registered and pending match',
      timestamp: '1 day ago',
      user: 'Robert Martinez',
      avatar: 'RM',
    },
    {
      id: 6,
      type: 'rejected',
      title: 'Rejected',
      description: 'PR-2024-102 rejected due to budget limit exceeded',
      timestamp: '2 days ago',
      user: 'Lisa Anderson',
      avatar: 'LA',
    },
  ]

  const activityIcons: Record<ActivityType, string> = {
    pr_created: '📋',
    po_created: '📦',
    gr_received: '✅',
    invoice_registered: '💳',
    approval: '✓',
    rejected: '✗',
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex gap-3 pb-3 border-b border-border last:border-0 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="flex-shrink-0 pt-1">{activityIcons[activity.type]}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 justify-between">
                <h4 className="font-medium text-sm">{activity.title}</h4>
                <p className="text-xs text-muted-foreground flex-shrink-0">{activity.timestamp}</p>
              </div>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{activity.description}</p>
              <p className="text-xs text-muted-foreground mt-1">by {activity.user}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
