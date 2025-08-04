"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import apiService from '@/lib/api'

interface SystemSettings {
  maintenanceMode: boolean
  emailNotifications: boolean
  autoBackup: boolean
  analyticsEnabled: boolean
  maxFileSize: number
  allowedFileTypes: string[]
  siteName: string
  siteDescription: string
  contactEmail: string
  supportPhone: string
}

interface SettingsContextType {
  settings: SystemSettings
  updateSettings: (newSettings: Partial<SystemSettings>) => void
  isLoading: boolean
  saveSettings: () => Promise<boolean>
}

const defaultSettings: SystemSettings = {
  maintenanceMode: false,
  emailNotifications: true,
  autoBackup: true,
  analyticsEnabled: true,
  maxFileSize: 10,
  allowedFileTypes: ["jpg", "jpeg", "png", "gif", "webp"],
  siteName: "Art Gallery",
  siteDescription: "Discover and purchase unique artworks from talented artists",
  contactEmail: "admin@artgallery.com",
  supportPhone: "+1 (555) 123-4567"
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load settings from localStorage on mount
    const savedSettings = localStorage.getItem('admin_settings')
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings)
        setSettings({ ...defaultSettings, ...parsedSettings })
      } catch (error) {
        console.error('Failed to load settings:', error)
      }
    }
  }, [])

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
  }

  const saveSettings = async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      // Save to localStorage
      localStorage.setItem('admin_settings', JSON.stringify(settings))
      
      // Save to backend
      const response = await apiService.updateSystemSettings(settings)
      if (!response.success) {
        throw new Error(response.error || 'Failed to save settings')
      }
      
      return true
    } catch (error) {
      console.error('Failed to save settings:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const value: SettingsContextType = {
    settings,
    updateSettings,
    isLoading,
    saveSettings,
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
} 