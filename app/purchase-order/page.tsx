import { PurchaseOrderList } from '@/components/purchase-order/po-list'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const metadata = {
  title: 'Purchase Order - Cockpit',
}

export default function PurchaseOrderPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Purchase Orders</h1>
          <p className="text-muted-foreground mt-1">Manage purchase orders and submissions</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add PO
        </Button>
      </div>
      <PurchaseOrderList />
    </div>
  )
}
