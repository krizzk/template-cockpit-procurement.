'use client'

import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface GR {
  id: number
  code: string
  poReference: string
  vendor: string
  acceptanceType: string
  receiver: string
  date: string
  status: 'received' | 'verified' | 'rejected'
}

export function GoodsReceiptList() {
  const grs: GR[] = [
    {
      id: 1,
      code: 'GR-2024-078',
      poReference: 'PO-2024-087',
      vendor: 'Global Supply Co.',
      acceptanceType: 'Partial',
      receiver: 'John Smith',
      date: '2024-12-10',
      status: 'verified',
    },
    {
      id: 2,
      code: 'GR-2024-079',
      poReference: 'PO-2024-088',
      vendor: 'Premium Materials Ltd',
      acceptanceType: 'Full',
      receiver: 'Jane Doe',
      date: '2024-12-11',
      status: 'received',
    },
    {
      id: 3,
      code: 'GR-2024-077',
      poReference: 'PO-2024-086',
      vendor: 'Quick Parts Inc',
      acceptanceType: 'Full',
      receiver: 'Michael Chen',
      date: '2024-12-09',
      status: 'rejected',
    },
  ]

  const statusColors = {
    received: 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400',
    verified: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    rejected: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
  }

  return (
    <div className="space-y-3">
      {grs.map((gr) => (
        <Card
          key={gr.id}
          className="cursor-pointer hover:shadow-elevated transition-smooth"
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 grid grid-cols-2 md:grid-cols-7 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">GR Code</p>
                  <p className="font-medium">{gr.code}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">PO Reference</p>
                  <p className="font-medium text-sm">{gr.poReference}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Vendor</p>
                  <p className="font-medium text-sm">{gr.vendor}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="font-medium">{gr.acceptanceType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Receiver</p>
                  <p className="font-medium text-sm">{gr.receiver}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium text-sm">{gr.date}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge
                    className={`mt-1 border ${statusColors[gr.status]}`}
                    variant="outline"
                  >
                    {gr.status.charAt(0).toUpperCase() + gr.status.slice(1)}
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
