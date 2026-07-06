'use client'

import { useState } from 'react'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { cn } from '@/lib/utils'

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const handleToggle = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches) {
      setCollapsed((c) => !c)
    } else {
      setMobileOpen((o) => !o)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <Header onMenuClick={handleToggle} />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          mobileOpen={mobileOpen}
          collapsed={collapsed}
          onClose={() => setMobileOpen(false)}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div
            className={cn(
              'transition-[padding] duration-300 ease-out',
              collapsed ? 'md:pl-0' : 'md:pl-64'
            )}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
