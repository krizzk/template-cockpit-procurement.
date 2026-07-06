'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ActionQueues() {
  const myTasks = [
    { id: 1, name: 'Approve PR-2024-001', priority: 'high', due: '2024-12-15' },
    { id: 2, name: 'Review PO from Vendor ABC', priority: 'medium', due: '2024-12-20' },
    { id: 3, name: 'Verify GR for PO-2024-045', priority: 'medium', due: '2024-12-18' },
  ]

  const approvalQueues = [
    { id: 1, docType: 'PR', step: 'Finance Review', status: 'In Progress' },
    { id: 2, docType: 'PO', step: 'Director Approval', status: 'Pending' },
    { id: 3, docType: 'Invoice', step: 'Matching', status: 'In Progress' },
  ]

  const prQueues = [
    { id: 1, number: 'PR-2024-001', requester: 'John Doe', department: 'IT', priority: 'critical' },
    { id: 2, number: 'PR-2024-002', requester: 'Jane Smith', department: 'HR', priority: 'high' },
    { id: 3, number: 'PR-2024-003', requester: 'Bob Johnson', department: 'Operations', priority: 'medium' },
  ]

  const deliveryMonitor = [
    { id: 1, poCode: 'PO-2024-045', vendor: 'Supplier XYZ', expected: '2024-12-20', remaining: '5 days' },
    { id: 2, poCode: 'PO-2024-046', vendor: 'Vendor ABC', expected: '2024-12-25', remaining: '10 days' },
  ]

  const priorityBadge = (priority: string) => {
    const colors = {
      critical: 'bg-destructive text-white',
      high: 'bg-orange-500 text-white',
      medium: 'bg-yellow-500 text-white',
      low: 'bg-green-500 text-white',
    }
    return colors[priority as keyof typeof colors] || colors.medium
  }

  return (
    <Tabs defaultValue="tasks" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto">
        <TabsTrigger value="tasks">My Tasks</TabsTrigger>
        <TabsTrigger value="approval">Approvals</TabsTrigger>
        <TabsTrigger value="pr">PRs</TabsTrigger>
        <TabsTrigger value="delivery">Delivery</TabsTrigger>
      </TabsList>

      <TabsContent value="tasks" className="space-y-4">
        <div className="space-y-2">
          {myTasks.map((task) => (
            <Card key={task.id} className="cursor-pointer hover:shadow-elevated transition-smooth">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium">{task.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">Due: {task.due}</p>
                  </div>
                  <Badge className={priorityBadge(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="approval" className="space-y-4">
        <div className="space-y-2">
          {approvalQueues.map((item) => (
            <Card key={item.id} className="cursor-pointer hover:shadow-elevated transition-smooth">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Doc Type</p>
                      <p className="font-medium">{item.docType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Step</p>
                      <p className="font-medium">{item.step}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Status</p>
                      <p className="font-medium">{item.status}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="pr" className="space-y-4">
        <div className="space-y-2">
          {prQueues.map((pr) => (
            <Card key={pr.id} className="cursor-pointer hover:shadow-elevated transition-smooth">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">PR Number</p>
                      <p className="font-medium">{pr.number}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Requester</p>
                      <p className="font-medium">{pr.requester}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Department</p>
                      <p className="font-medium">{pr.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Priority</p>
                      <Badge className={priorityBadge(pr.priority)}>
                        {pr.priority}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="delivery" className="space-y-4">
        <div className="space-y-2">
          {deliveryMonitor.map((delivery) => (
            <Card key={delivery.id} className="cursor-pointer hover:shadow-elevated transition-smooth">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">PO Code</p>
                      <p className="font-medium">{delivery.poCode}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Vendor</p>
                      <p className="font-medium">{delivery.vendor}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Expected</p>
                      <p className="font-medium">{delivery.expected}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Remaining</p>
                      <p className="font-medium text-warning">{delivery.remaining}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  )
}
