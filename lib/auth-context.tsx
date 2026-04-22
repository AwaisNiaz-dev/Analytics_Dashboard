'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Get stored user data
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      const existingUser = storedUsers.find((u: any) => u.email === email && u.password === password)
      
      if (!existingUser) {
        throw new Error('Invalid email or password')
      }

      const userData = { id: existingUser.id, email: existingUser.email, name: existingUser.name }
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
    } catch (error) {
      setUser(null)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Check if user already exists
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      if (storedUsers.find((u: any) => u.email === email)) {
        throw new Error('Email already registered')
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        name
      }

      storedUsers.push(newUser)
      localStorage.setItem('users', JSON.stringify(storedUsers))
      
      const userData = { id: newUser.id, email: newUser.email, name: newUser.name }
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
    } catch (error) {
      setUser(null)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
