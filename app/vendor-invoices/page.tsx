import { VendorInvoiceList } from '@/components/vendor-invoices/invoice-list'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export const metadata = {
  title: 'Vendor Invoices - Cockpit',
}

export default function VendorInvoicesPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Vendor Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage and match vendor invoices</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Register Invoice
        </Button>
      </div>
      <VendorInvoiceList />
    </div>
  )
}
