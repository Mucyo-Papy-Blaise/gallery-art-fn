"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Palette, User, Settings, Eye, Edit } from "lucide-react"
import apiService from "@/lib/api"
import Header from "@/components/user/header"
import Footer from "@/components/user/footer"

interface Artwork {
  _id: string
  title: string
  description: string
  price: number
  category: string
  medium: string
  images: string[]
  status: 'available' | 'sold' | 'reserved'
  yearCreated: number
  tags?: string[]
}

export default function ArtistDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [stats, setStats] = useState({
    totalArtworks: 0,
    availableArtworks: 0,
    soldArtworks: 0,
    totalValue: 0
  })

  useEffect(() => {
    // Redirect if not logged in or not an artist
    if (user && user.role !== "artist") {
      router.push("/")
      return
    }
    
    if (user) {
      fetchArtistData()
    }
  }, [user, router])

  const fetchArtistData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Fetch artist's artworks
      const response = await apiService.getArtistArtworks(user?._id || '')
      
      if (response.success && response.data) {
        const artworksData = Array.isArray(response.data) ? response.data : response.data.artworks || response.data
        setArtworks(artworksData)
        
        // Calculate stats
        const totalArtworks = artworksData.length
        const availableArtworks = artworksData.filter(art => art.status === 'available').length
        const soldArtworks = artworksData.filter(art => art.status === 'sold').length
        const totalValue = artworksData.reduce((sum, art) => sum + art.price, 0)
        
        setStats({
          totalArtworks,
          availableArtworks,
          soldArtworks,
          totalValue
        })
      } else {
        throw new Error(response.error || 'Failed to fetch artist data')
      }
    } catch (error) {
      console.error('Failed to fetch artist data:', error)
      setError('Failed to load artist data')
    } finally {
      setLoading(false)
    }
  }

  // Show access denied if not an artist
  if (user && user.role !== "artist") {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main className="pt-20">
          <div className="max-w-md mx-auto px-6 py-12 text-center">
            <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
            <p className="text-gray-400 mb-6">This page is for artists only</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Artist Dashboard</h1>
            <p className="text-gray-400 text-lg">Welcome back, {user?.name}</p>
          </motion.div>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Stats Cards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Artworks</p>
                  <p className="text-2xl font-bold">{stats.totalArtworks}</p>
                </div>
                <Palette className="h-8 w-8 text-orange-500" />
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Available</p>
                  <p className="text-2xl font-bold text-green-400">{stats.availableArtworks}</p>
                </div>
                <Eye className="h-8 w-8 text-green-400" />
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Sold</p>
                  <p className="text-2xl font-bold text-blue-400">{stats.soldArtworks}</p>
                </div>
                <Edit className="h-8 w-8 text-blue-400" />
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Value</p>
                  <p className="text-2xl font-bold">{stats.totalValue.toLocaleString()} RWF</p>
                </div>
                <User className="h-8 w-8 text-purple-400" />
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gray-900 rounded-lg p-6 mb-12"
          >
            <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => router.push('/artist/profile')}
                className="flex items-center justify-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <User className="h-5 w-5" />
                <span>My Profile</span>
              </button>
              
              <button
                onClick={() => router.push('/artist/artworks')}
                className="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <Palette className="h-5 w-5" />
                <span>My Artworks</span>
              </button>
              
              <button
                onClick={() => router.push('/artist/settings')}
                className="flex items-center justify-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </button>
            </div>
          </motion.div>

          {/* Recent Artworks */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gray-900 rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recent Artworks</h2>
              <button
                onClick={() => router.push('/artist/artworks')}
                className="text-orange-500 hover:text-orange-400 text-sm"
              >
                View All
              </button>
            </div>

            {artworks.length === 0 ? (
              <div className="text-center py-12">
                <Palette className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No Artworks Yet</h3>
                <p className="text-gray-400 mb-6">Your artworks will appear here once they're added by an admin.</p>
                <p className="text-sm text-gray-500">Contact an administrator to add your artworks to the gallery.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artworks.slice(0, 6).map((artwork, index) => (
                  <motion.div
                    key={artwork._id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700 transition-colors"
                  >
                    <div className="relative h-48">
                      <img
                        src={artwork.images[0] || "/placeholder.svg?height=200&width=300"}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          artwork.status === 'available' ? 'bg-green-500 text-white' :
                          artwork.status === 'sold' ? 'bg-red-500 text-white' :
                          'bg-yellow-500 text-black'
                        }`}>
                          {artwork.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{artwork.title}</h3>
                      <p className="text-gray-400 text-sm mb-2">{artwork.medium}</p>
                      <p className="text-orange-500 font-bold">{artwork.price.toLocaleString()} RWF</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 