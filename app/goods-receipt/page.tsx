import { GoodsReceiptList } from '@/components/goods-receipt/gr-list'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const metadata = {
  title: 'Goods Receipt - Cockpit',
}

export default function GoodsReceiptPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Goods Receipt</h1>
          <p className="text-muted-foreground mt-1">Record and manage incoming deliveries</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Record Delivery
        </Button>
      </div>
      <GoodsReceiptList />
    </div>
  )
}
