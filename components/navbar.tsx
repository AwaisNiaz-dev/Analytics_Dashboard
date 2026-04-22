'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const { user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  return (
    <nav className="bg-blue-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center">
              SA
            </div>
            <span>Sales Analytics</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#about" className="hover:text-blue-300 transition">
              About
            </Link>
            <Link href="/#contact" className="hover:text-blue-300 transition">
              Contact
            </Link>
            <Link href="/#products" className="hover:text-blue-300 transition">
              Products
            </Link>
          </div>

          {/* Right Side - Auth or User Menu */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src="https://github.com/shadcn.png" alt={user.name} />
                    <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem className="cursor-pointer">
                    <span className="text-sm font-medium">{user.name}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <span className="text-xs text-gray-500">{user.email}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-red-600" onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="outline" asChild className="border-white text-white hover:bg-blue-800">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="bg-blue-400 hover:bg-blue-500 text-white">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/#about" className="block hover:text-blue-300 transition py-2">
              About
            </Link>
            <Link href="/#contact" className="block hover:text-blue-300 transition py-2">
              Contact
            </Link>
            <Link href="/#products" className="block hover:text-blue-300 transition py-2">
              Products
            </Link>
            {!user && (
              <div className="flex gap-2 pt-2">
                <Button variant="outline" asChild className="flex-1 border-white text-white">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="flex-1 bg-blue-400 hover:bg-blue-500">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}
            {user && (
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="w-full"
              >
                Logout
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
