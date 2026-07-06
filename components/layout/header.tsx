'use client'

import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Bell,
  Moon,
  Sun,
  LogOut,
  Settings,
  User,
  PanelLeft,
  Search,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const routeLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  vendors: 'Vendor Management',
  'purchase-request': 'Purchase Request',
  'purchase-order': 'Purchase Order',
  'goods-receipt': 'Goods Receipt',
  'vendor-invoices': 'Vendor Invoices',
  reports: 'Reports',
}

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  const segment = pathname.split('/').filter(Boolean)[0]
  const pageLabel = routeLabels[segment] ?? 'Dashboard'

  return (
    <header className="sticky top-0 right-0 left-0 h-14 bg-card border-b border-border z-40 flex items-center gap-3 px-4 md:px-6">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-2.5 flex-shrink-0">
        <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-secondary-foreground text-sm font-bold">
          C
        </div>
        <span className="hidden md:inline text-sm font-semibold tracking-tight">
          Cockpit
        </span>
      </Link>

      {/* Sidebar toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        aria-label="Toggle sidebar"
        className="h-8 w-8 rounded-md text-muted-foreground hover:text-foreground"
      >
        <PanelLeft className="w-4 h-4" />
      </Button>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 min-w-0 text-sm">
        <span className="text-muted-foreground">Procurement</span>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60 flex-shrink-0" />
        <span className="font-medium truncate">{pageLabel}</span>
      </nav>

      {/* Right section */}
      <div className="flex items-center gap-1 md:gap-2 ml-auto">
        {/* Search */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="h-8 w-56 pl-8 text-sm bg-muted/60 border-transparent focus-visible:bg-card"
          />
        </div>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle theme"
          className="h-8 w-8 rounded-md text-muted-foreground hover:text-foreground"
        >
          {mounted && theme === 'dark' ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="h-8 w-8 rounded-md relative text-muted-foreground hover:text-foreground"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
        </Button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-8 px-1.5 md:px-2 rounded-md flex items-center gap-2"
            >
              <div className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center text-secondary-foreground text-[10px] font-semibold">
                JD
              </div>
              <span className="hidden sm:inline text-sm font-medium">John Doe</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground font-normal">Procurement Lead</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <User className="w-4 h-4 mr-2" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="w-4 h-4 mr-2" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
