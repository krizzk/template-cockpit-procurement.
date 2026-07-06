'use client'

import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface Invoice {
  id: number
  code: string
  invoiceNumber: string
  poReference: string
  vendor: string
  invoiceDate: string
  dueDate: string
  amount: string
  matchingResult: 'matched' | 'partial' | 'unmatched'
  status: 'pending' | 'approved' | 'rejected'
}

export function VendorInvoiceList() {
  const invoices: Invoice[] = [
    {
      id: 1,
      code: 'VI-2024-512',
      invoiceNumber: 'INV-2024-5421',
      poReference: 'PO-2024-087',
      vendor: 'Global Supply Co.',
      invoiceDate: '2024-12-10',
      dueDate: '2024-12-25',
      amount: '$12,500',
      matchingResult: 'matched',
      status: 'approved',
    },
    {
      id: 2,
      code: 'VI-2024-511',
      invoiceNumber: 'INV-2024-5420',
      poReference: 'PO-2024-088',
      vendor: 'Premium Materials Ltd',
      invoiceDate: '2024-12-09',
      dueDate: '2024-12-24',
      amount: '$3,200',
      matchingResult: 'partial',
      status: 'pending',
    },
    {
      id: 3,
      code: 'VI-2024-510',
      invoiceNumber: 'INV-2024-5419',
      poReference: 'PO-2024-089',
      vendor: 'Quick Parts Inc',
      invoiceDate: '2024-12-08',
      dueDate: '2024-12-23',
      amount: '$8,900',
      matchingResult: 'unmatched',
      status: 'rejected',
    },
  ]

  const matchingColors = {
    matched: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    partial: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400',
    unmatched: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
  }

  const statusColors = {
    pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400',
    approved: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    rejected: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
  }

  return (
    <div className="space-y-3">
      {invoices.map((invoice) => (
        <Card
          key={invoice.id}
          className="cursor-pointer hover:shadow-elevated transition-smooth"
        >
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 grid grid-cols-2 md:grid-cols-9 gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">VI Code</p>
                  <p className="font-medium text-sm">{invoice.code}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Invoice #</p>
                  <p className="font-medium text-sm">{invoice.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">PO Ref</p>
                  <p className="font-medium text-sm">{invoice.poReference}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Vendor</p>
                  <p className="font-medium text-sm">{invoice.vendor}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium text-sm">{invoice.invoiceDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="font-medium">{invoice.amount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Matching</p>
                  <Badge
                    className={`mt-1 border text-xs ${matchingColors[invoice.matchingResult]}`}
                    variant="outline"
                  >
                    {invoice.matchingResult}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge
                    className={`mt-1 border text-xs ${statusColors[invoice.status]}`}
                    variant="outline"
                  >
                    {invoice.status}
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
