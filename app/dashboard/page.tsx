import { DashboardOverview } from '@/components/dashboard/overview'
import { ActionQueues } from '@/components/dashboard/action-queues'
import { RecentActivities } from '@/components/dashboard/recent-activities'

export const metadata = {
  title: 'Dashboard - Cockpit',
}

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Overview Section */}
      <section>
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s what&apos;s happening in procurement.</p>
        </div>
        <DashboardOverview />
      </section>

      {/* Action Queues */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Action Queues</h2>
        <ActionQueues />
      </section>

      {/* Recent Activities */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Procurement Activities</h2>
        <RecentActivities />
      </section>
    </div>
  )
}
