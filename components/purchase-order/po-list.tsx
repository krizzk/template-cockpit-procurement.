'use client'

import { Eye, Edit2, Trash2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PO {
  id: number
  number: string
  vendor: string
  prReference: string
  items: number
  totalAmount: string
  status: 'draft' | 'submitted' | 'approved'
}

export function PurchaseOrderList() {
  const pos: PO[] = [
    {
      id: 1,
      number: 'PO-2024-089',
      vendor: 'Global Supply Co.',
      prReference: 'PR-2024-001',
      items: 15,
      totalAmount: '$12,500',
      status: 'draft',
    },
    {
      id: 2,
      number: 'PO-2024-088',
      vendor: 'Premium Materials Ltd',
      prReference: 'PR-2024-002',
      items: 8,
      totalAmount: '$3,200',
      status: 'submitted',
    },
    {
      id: 3,
      number: 'PO-2024-087',
      vendor: 'Quick Parts Inc',
      prReference: 'PR-2023-098',
      items: 24,
      totalAmount: '$8,900',
      status: 'approved',
    },
  ]

  const statusColors = {
    draft: 'bg-slate-500/10 text-slate-600 border-slate-500/20 dark:text-slate-400',
    submitted: 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400',
    approved: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
  }

  return (
    <div className="space-y-3">
      {pos.map((po) => (
        <Card
          key={po.id}
          className="cursor-pointer hover:shadow-elevated transition-smooth"
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 grid grid-cols-2 md:grid-cols-6 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">PO #</p>
                  <p className="font-medium">{po.number}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Vendor</p>
                  <p className="font-medium text-sm">{po.vendor}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">PR Reference</p>
                  <p className="font-medium text-sm">{po.prReference}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Items</p>
                  <p className="font-medium">{po.items}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Amount</p>
                  <p className="font-medium">{po.totalAmount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge
                    className={`mt-1 border ${statusColors[po.status]}`}
                    variant="outline"
                  >
                    {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button size="sm" variant="ghost">
                  <Eye className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost">
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost">
                  <Trash2 className="w-4 h-4" />
                </Button>
                {po.status === 'draft' && (
                  <Button size="sm" variant="ghost" className="text-primary">
                    <Send className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
