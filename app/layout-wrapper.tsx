'use client'

import { useEffect } from 'react'

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  // Initialize demo account on first load
  useEffect(() => {
    const hasInitialized = localStorage.getItem('demo-initialized')
    if (!hasInitialized) {
      const demoUsers = [
        {
          id: '1',
          email: 'demo@example.com',
          password: 'demo123',
          name: 'Demo User',
        },
      ]
      localStorage.setItem('users', JSON.stringify(demoUsers))
      localStorage.setItem('demo-initialized', 'true')
    }
  }, [])

  return children
}
