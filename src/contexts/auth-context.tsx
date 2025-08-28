'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, mockAuth } from '@/lib/mock-data'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  register: (userData: Partial<User>) => Promise<{ success: boolean; error?: string; user?: User }>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Migrate any old localStorage data to new key format
    const oldUserData = localStorage.getItem('convergent-ah-user')
    if (oldUserData) {
      localStorage.setItem('convergent_user', oldUserData)
      localStorage.removeItem('convergent-ah-user')
    }

    // Check for existing session - using the correct localStorage key
    const savedUser = localStorage.getItem('convergent_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error parsing saved user data:', error)
        localStorage.removeItem('convergent_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Properly await the async login function
      const result = await mockAuth.login(email, password)
      if (result.success && result.user) {
        setUser(result.user)
        setIsAuthenticated(true)
        return { success: true }
      } else {
        return { success: false, error: result.error || 'Login failed' }
      }
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred' }
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    mockAuth.logout()
  }

  const register = async (userData: Partial<User>): Promise<{ success: boolean; error?: string; user?: User }> => {
    try {
      // This would typically call an API endpoint
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email || '',
        name: userData.name || '',
        role: userData.role || 'academic',
        organization: userData.organization || '',
        subscription: 'trial',
        createdAt: new Date().toISOString(),
        onboardingCompleted: false
      }
      
      setUser(newUser)
      setIsAuthenticated(true)
      localStorage.setItem('convergent_user', JSON.stringify(newUser))
      
      return { success: true, user: newUser }
    } catch (error) {
      return { success: false, error: 'Registration failed' }
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      register,
      loading
    }}>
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