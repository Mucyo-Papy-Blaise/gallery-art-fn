"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Search, Heart, MessageCircle } from "lucide-react"
import apiService from "@/lib/api"
import Header from "@/components/user/header"
import Footer from "@/components/user/footer"

interface Artist {
  _id: string
  name: string
  bio?: string
  avatar?: string
  artworksCount?: number
}

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const response = await apiService.getArtists()
        if (response.success && response.data) {
          // Handle both array and object responses from your API
          let artistsData: Artist[] = [];
          if (Array.isArray(response.data)) {
            artistsData = response.data;
          } else if (typeof response.data === "object" && response.data !== null && Array.isArray((response.data as any).artists)) {
            artistsData = (response.data as any).artists;
          } else {
            artistsData = [];
          }
          setArtists(artistsData);
        } else {
          // Fallback to mock data
          setArtists([
            {
              _id: '1',
              name: 'Mucyo Art',
              bio: 'Contemporary abstract artist specializing in vibrant color compositions',
              avatar: '/placeholder-user.jpg',
              artworksCount: 15
            },
            {
              _id: '2',
              name: 'Rwigara Art',
              bio: 'Digital art specialist creating innovative digital compositions',
              avatar: '/placeholder-user.jpg',
              artworksCount: 12
            },
            {
              _id: '3',
              name: 'Kigali Creative',
              bio: 'Modern painting artist with a focus on urban landscapes',
              avatar: '/placeholder-user.jpg',
              artworksCount: 8
            },
            {
              _id: '4',
              name: 'Olga Skorokhodova',
              bio: 'International artist known for aquatic-themed sculptures',
              avatar: '/placeholder-user.jpg',
              artworksCount: 20
            }
          ])
        }
      } catch (error) {
        console.error('Failed to fetch artists:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchArtists()
  }, [])

  const filteredArtists = artists.filter(artist =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artist.bio?.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Artists</h1>
            <p className="text-gray-400 text-lg">Discover talented artists from around the world</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search artists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-orange-500"
              />
            </div>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-800 h-64 rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-800 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-800 rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredArtists.map((artist, index) => (
                <motion.div
                  key={artist._id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors"
                >
                  <div className="relative">
                    <Image
                      src={artist.avatar || "/placeholder-user.jpg"}
                      alt={artist.name}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                        <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                          <Heart className="w-5 h-5 text-gray-800" />
                        </button>
                        <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                          <MessageCircle className="w-5 h-5 text-gray-800" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{artist.name}</h3>
                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                      {artist.bio || "Artist bio coming soon..."}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-500 font-semibold">
                        {artist.artworksCount || 0} artworks
                      </span>
                      <button className="text-orange-500 hover:text-orange-400 text-sm font-medium">
                        View Profile →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!isLoading && filteredArtists.length === 0 && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <p className="text-gray-400 text-lg">No artists found matching your search.</p>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
} 