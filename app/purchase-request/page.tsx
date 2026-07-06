import { PurchaseRequestList } from '@/components/purchase-request/pr-list'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const metadata = {
  title: 'Purchase Request - Cockpit',
}

export default function PurchaseRequestPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Purchase Requests</h1>
          <p className="text-muted-foreground mt-1">Create and manage purchase requests</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add PR
        </Button>
      </div>
      <PurchaseRequestList />
    </div>
  )
}
