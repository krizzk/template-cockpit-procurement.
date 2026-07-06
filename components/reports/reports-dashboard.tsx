'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Eye } from 'lucide-react'

interface Report {
  id: number
  code: string
  requester: string
  department: string
  purpose: string
  priority: string
  totalEst: string
  status: string
}

export function ReportsDashboard() {
  const [reportTarget, setReportTarget] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [purposeFilter, setPurposeFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')

  const reports: Report[] = [
    {
      id: 1,
      code: 'PR-2024-001',
      requester: 'Sarah Wilson',
      department: 'IT',
      purpose: 'Office Computers',
      priority: 'high',
      totalEst: '$12,500',
      status: 'approved',
    },
    {
      id: 2,
      code: 'PR-2024-002',
      requester: 'Michael Chen',
      department: 'Operations',
      purpose: 'Maintenance Supplies',
      priority: 'medium',
      totalEst: '$3,200',
      status: 'approved',
    },
    {
      id: 3,
      code: 'PR-2024-003',
      requester: 'Emma Garcia',
      department: 'HR',
      purpose: 'Training Materials',
      priority: 'low',
      totalEst: '$5,000',
      status: 'pending',
    },
    {
      id: 4,
      code: 'PO-2024-089',
      requester: 'John Smith',
      department: 'Finance',
      purpose: 'Equipment',
      priority: 'critical',
      totalEst: '$25,000',
      status: 'approved',
    },
  ]

  const priorityColors = {
    low: 'bg-green-500/10 text-green-600 border-green-500/20',
    medium: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    high: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
    critical: 'bg-red-500/10 text-red-600 border-red-500/20',
  }

  const statusColors = {
    pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    approved: 'bg-green-500/10 text-green-600 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-600 border-red-500/20',
  }

  return (
    <div className="space-y-8">
      {/* Filter Section */}
      <Card>
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Report Target</label>
              <Select value={reportTarget} onValueChange={setReportTarget}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pr">Purchase Requests</SelectItem>
                  <SelectItem value="po">Purchase Orders</SelectItem>
                  <SelectItem value="invoice">Invoices</SelectItem>
                  <SelectItem value="all">All</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Start Date</label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">End Date</label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Priority</label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Purpose</label>
              <Select value={purposeFilter} onValueChange={setPurposeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Select purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="supplies">Supplies</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="services">Services</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline">Clear Filters</Button>
            <Button>Generate Report</Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Report Results</h2>
        <div className="space-y-3">
          {reports.map((report) => (
            <Card key={report.id} className="cursor-pointer hover:shadow-elevated transition-smooth">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-2 md:grid-cols-7 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Code</p>
                      <p className="font-medium">{report.code}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Requester</p>
                      <p className="font-medium text-sm">{report.requester}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Department</p>
                      <p className="font-medium text-sm">{report.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Purpose</p>
                      <p className="font-medium text-sm">{report.purpose}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Priority</p>
                      <Badge
                        className={`mt-1 border ${
                          priorityColors[report.priority as keyof typeof priorityColors]
                        }`}
                        variant="outline"
                      >
                        {report.priority}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total Est</p>
                      <p className="font-medium">{report.totalEst}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Status</p>
                      <Badge
                        className={`mt-1 border ${
                          statusColors[report.status as keyof typeof statusColors]
                        }`}
                        variant="outline"
                      >
                        {report.status}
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
      </div>
    </div>
  )
}
