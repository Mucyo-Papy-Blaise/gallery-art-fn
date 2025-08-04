"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { useRouter } from "next/navigation"
import apiService from "@/lib/api"

interface User {
  _id: string
  name: string
  email: string
  role: 'admin' | 'artist' | 'buyer'
  bio?: string
  avatar?: string
  isActive?: boolean
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateProfile: (data: { name?: string; bio?: string; avatar?: string }) => Promise<{ success: boolean; error?: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token')
      if (token) {
        const response = await apiService.getProfile()
        if (response.success && response.data) {
          setUser(response.data.user)
        } else {
          localStorage.removeItem('token')
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('token')
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await apiService.login({ email, password })
      console.log('Login response:', response) // Debug log
      if (response.success && response.data) {
        const { token, user: userData } = response.data
        console.log('User data:', userData) // Debug log
        console.log('User role:', userData.role) // Debug log
        localStorage.setItem('token', token)
        setUser(userData)
        
        // Role-based redirect
        if (userData.role === 'admin') {
          console.log('Redirecting to admin dashboard') // Debug log
          router.push('/admin/dashboard')
        } else if (userData.role === 'artist') {
          console.log('Redirecting to artist dashboard') // Debug log
          router.push('/artist/dashboard')
        } else {
          console.log('Redirecting to home') // Debug log
          router.push('/') // Buyer goes to home
        }
        
        return { success: true }
      } else {
        console.log('Login failed:', response.error) // Debug log
        return { success: false, error: response.error || 'Login failed' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Login failed' }
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      const response = await apiService.register({ name, email, password })
      if (response.success && response.data) {
        const { token, user: userData } = response.data
        localStorage.setItem('token', token)
        setUser(userData)
        router.push('/') // New buyers go to home
        return { success: true }
      } else {
        return { success: false, error: response.error || 'Registration failed' }
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: 'Registration failed' }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    router.push('/')
  }

  const updateProfile = async (data: { name?: string; bio?: string; avatar?: string }) => {
    try {
      const response = await apiService.updateProfile(data)
      if (response.success && response.data) {
        setUser(prev => prev ? { ...prev, ...(response.data as any).user } : null)
        return { success: true }
      } else {
        return { success: false, error: response.error || 'Profile update failed' }
      }
    } catch (error) {
      console.error('Profile update error:', error)
      return { success: false, error: 'Profile update failed' }
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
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