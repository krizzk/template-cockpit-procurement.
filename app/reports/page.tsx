import { ReportsDashboard } from '@/components/reports/reports-dashboard'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export const metadata = {
  title: 'Reports - Cockpit',
}

export default function ReportsPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Procurement Reports</h1>
          <p className="text-muted-foreground mt-1">Analysis and insights for procurement activities</p>
        </div>
        <Button className="gap-2" variant="outline">
          <Download className="w-4 h-4" />
          Export CSV
        </Button>
      </div>
      <ReportsDashboard />
    </div>
  )
}
