"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Settings, User, Bell, Shield, Palette, Crown, LogOut } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleLogout = () => {
    setLoading(true)
    logout()
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 'artist':
        return <Palette className="h-5 w-5 text-purple-500" />;
      default:
        return <User className="h-5 w-5 text-blue-500" />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'artist':
        return 'Artist';
      default:
        return 'Buyer';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p>Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Settings</h1>
            <p className="text-gray-400 text-lg">Manage your account preferences</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Account Information */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-gray-900 rounded-lg p-6 mb-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <User className="h-6 w-6" />
                  Account Information
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-800">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <User className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{user.name}</h3>
                      <p className="text-gray-400">{user.email}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        {getRoleIcon(user.role)}
                        <span className="text-sm text-gray-400">{getRoleLabel(user.role)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Settings Sections */}
              <div className="space-y-6">
                {/* Profile Settings */}
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile Settings
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => router.push('/profile')}
                      className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span>Edit Profile</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                    
                    {user.role === 'artist' && (
                      <button
                        onClick={() => router.push('/artist/profile')}
                        className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span>Artist Profile</span>
                          <span className="text-gray-400">→</span>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                {/* Notification Settings */}
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notifications
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <span>Email Notifications</span>
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <span>Order Updates</span>
                      <input type="checkbox" className="w-4 h-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <span>New Artwork Alerts</span>
                      <input type="checkbox" className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Security Settings */}
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Security
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <span>Change Password</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                    <button className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <span>Two-Factor Authentication</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions Sidebar */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              {/* Role-specific Actions */}
              {user.role === 'admin' && (
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Crown className="h-5 w-5 text-yellow-500" />
                    Admin Actions
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => router.push('/admin/dashboard')}
                      className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span>Admin Dashboard</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                    <button
                      onClick={() => router.push('/admin/artworks/add')}
                      className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span>Add Artwork</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {user.role === 'artist' && (
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Palette className="h-5 w-5 text-purple-500" />
                    Artist Actions
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => router.push('/artist/dashboard')}
                      className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span>Artist Dashboard</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                    <button
                      onClick={() => router.push('/artist/artworks')}
                      className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span>My Artworks</span>
                        <span className="text-gray-400">→</span>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* User Actions */}
              <div className="bg-gray-900 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => router.push('/cart')}
                    className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span>Shopping Cart</span>
                      <span className="text-gray-400">→</span>
                    </div>
                  </button>
                  <button
                    onClick={() => router.push('/wishlist')}
                    className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span>My Wishlist</span>
                      <span className="text-gray-400">→</span>
                    </div>
                  </button>
                  <button
                    onClick={() => router.push('/')}
                    className="w-full text-left p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span>Back to Home</span>
                      <span className="text-gray-400">→</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Logout */}
              <div className="bg-gray-900 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Account</h3>
                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  <LogOut className="h-5 w-5" />
                  <span>{loading ? "Logging out..." : "Logout"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 