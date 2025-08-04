"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Heart, MessageCircle } from "lucide-react"
import { useState, useEffect } from "react"
import apiService from "@/lib/api"

interface Artist {
  _id: string
  name: string
  bio?: string
  avatar?: string
  artworksCount?: number
  email?: string
  isActive?: boolean
}

export default function PopularArtists() {
  const [artists, setArtists] = useState<Artist[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        setError(null)
        const response = await apiService.getArtists()
        
        if (response.success && response.data) {
          // Handle the backend response format
          const artistsData = Array.isArray(response.data) ? response.data : response.data.artists || response.data
          // Filter only active artists and limit to 3 for display
          const activeArtists = artistsData
            .filter((artist: Artist) => artist.isActive !== false)
            .slice(0, 3)
          setArtists(activeArtists)
        } else {
          throw new Error(response.error || 'Failed to fetch artists')
        }
      } catch (error) {
        console.error('Failed to fetch artists:', error)
        setError('Failed to load artists')
        setArtists([]) // No fallback data - show empty state
      } finally {
        setIsLoading(false)
      }
    }

    fetchArtists()
  }, [])

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12"
        >
          Popular artists
        </motion.h2>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-900 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-gray-800 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-800 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-800 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {artists.map((artist, index) => (
              <motion.div
                key={artist._id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <Image
                    src={artist.avatar || "/placeholder-user.jpg"}
                    alt={artist.name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{artist.name}</h3>
                    <p className="text-gray-400 text-sm">{artist.bio || 'Artist'}</p>
                    <p className="text-gray-400 text-sm">{artist.artworksCount || 0} artworks</p>
                    <p className="text-orange-500 text-sm mt-2">View Profile</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button className="text-orange-500 font-medium hover:text-orange-400 transition-colors border-b border-orange-500">
            Explore All Artist
          </button>
        </motion.div>
      </div>
    </section>
  )
}
