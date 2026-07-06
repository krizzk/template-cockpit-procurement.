'use client'

import { useState } from 'react'
import { Eye, Shield, Edit2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface Vendor {
  id: number
  code: string
  name: string
  taxId: string
  paymentTerms: string
  status: 'pending' | 'active' | 'blacklist'
}

export function VendorList() {
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [isViewOpen, setIsViewOpen] = useState(false)

  const vendors: Vendor[] = [
    {
      id: 1,
      code: 'VND-001',
      name: 'Global Supply Co.',
      taxId: 'TAX-123456789',
      paymentTerms: 'Net 30',
      status: 'active',
    },
    {
      id: 2,
      code: 'VND-002',
      name: 'Premium Materials Ltd',
      taxId: 'TAX-987654321',
      paymentTerms: 'Net 45',
      status: 'active',
    },
    {
      id: 3,
      code: 'VND-003',
      name: 'Quick Parts Inc',
      taxId: 'TAX-555666777',
      paymentTerms: 'COD',
      status: 'pending',
    },
    {
      id: 4,
      code: 'VND-004',
      name: 'International Goods',
      taxId: 'TAX-888999000',
      paymentTerms: 'Net 60',
      status: 'blacklist',
    },
  ]

  const statusColors = {
    active: 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400',
    pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400',
    blacklist: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
  }

  return (
    <>
      <div className="space-y-3">
        {vendors.map((vendor) => (
          <Card
            key={vendor.id}
            className="cursor-pointer hover:shadow-elevated transition-smooth"
          >
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Code</p>
                    <p className="font-medium">{vendor.code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p className="font-medium">{vendor.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tax ID</p>
                    <p className="font-medium text-sm">{vendor.taxId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Payment Terms</p>
                    <p className="font-medium">{vendor.paymentTerms}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <Badge
                      className={`mt-1 border ${statusColors[vendor.status]}`}
                      variant="outline"
                    >
                      {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setSelectedVendor(vendor)
                      setIsViewOpen(true)
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  {vendor.status !== 'blacklist' && (
                    <Button size="sm" variant="ghost">
                      <Shield className="w-4 h-4" />
                    </Button>
                  )}
                  <Button size="sm" variant="ghost">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* View Vendor Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Vendor Details</DialogTitle>
          </DialogHeader>

          {selectedVendor && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Code</p>
                    <p className="font-medium">{selectedVendor.code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedVendor.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tax ID</p>
                    <p className="font-medium">{selectedVendor.taxId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Payment Terms</p>
                    <p className="font-medium">{selectedVendor.paymentTerms}</p>
                  </div>
                </div>
              </div>

              {/* Contacts */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Contacts</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Primary Contact:</span>
                    <span>John Smith</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span>john@vendor.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>

              {/* Addresses */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Addresses</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Billing:</span>
                    <span>123 Business St, City, State</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping:</span>
                    <span>456 Industrial Ave, City, State</span>
                  </div>
                </div>
              </div>

              {/* Bank Account */}
              <div>
                <h3 className="text-sm font-semibold mb-4">Bank Account</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank Name:</span>
                    <span>International Bank Corp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Number:</span>
                    <span>****1234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Swift Code:</span>
                    <span>IBCOUS33</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
