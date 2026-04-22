'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import {
  BarChart3,
  Menu,
  X,
  LogOut,
  Home,
  TrendingUp,
  PieChart,
  BarChart4,
} from 'lucide-react'

const menuItems = [
  { label: 'Dashboard', icon: Home, href: '/dashboard' },
  { label: 'Sales Analytics', icon: BarChart3, href: '/saleAnalytics' },
  { label: 'Product Analysis', icon: PieChart, href: '/productAnalyse' },
  { label: 'Trends', icon: TrendingUp, href: '/trend' },
]

interface DashboardSidebarProps {
  collapsed?: boolean;
  setCollapsed?: (collapsed: boolean) => void;
}

export function DashboardSidebar({ collapsed: initialCollapsed = false,
  setCollapsed: externalSetCollapsed   // ← Yeh bhi add karein
 }: DashboardSidebarProps) {
  const { logout } = useAuth()
  const [collapsed, setCollapsed] = useState(initialCollapsed)
  const [mobileOpen, setMobileOpen] = useState(false)


  // Internal + External state sync
  const handleToggle = () => {
    const newValue = !collapsed
    setCollapsed(newValue)
    if (externalSetCollapsed) {
      externalSetCollapsed(newValue)
    }
  }
  
  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-white text-white hover:bg-blue-700"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-gray-100 text-black transition-all duration-300 z-30 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        {/* Header */}
        <div className="p-4 border-b border-blue-800 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center">
                <BarChart3 size={18} />
              </div>
              <span className="font-bold">SuperNova Solutions</span>
            </div>
          )}
          <button
            onClick={handleToggle}           // ← Yeh change kiya
            className="hidden md:block p-1 hover:bg-blue-800 rounded-lg"
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2 flex-1">
          {menuItems.map(item => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800 transition-colors group"
              >
                <Icon size={20} className="flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
                {collapsed && (
                  <div className="absolute left-20 hidden group-hover:block bg-blue-800 px-2 py-1 rounded text-xs whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-blue-800">
          <Button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 justify-center"
            size="sm"
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  )
}
