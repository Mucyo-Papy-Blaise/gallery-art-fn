"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import apiService from "@/lib/api"

interface Artwork {
  _id: string
  title: string
  description: string
  price: number
  category: string
  images: string[]
  artist: {
    _id: string
    name: string
    bio?: string
    avatar?: string
  }
  status: 'available' | 'sold' | 'reserved'
  medium?: string
  yearCreated?: number
}

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        setError(null)
        const response = await apiService.getArtworks({ limit: 6 })
        
        if (response.success && response.data) {
          // Handle the backend response format
          const artworksData = Array.isArray(response.data) ? response.data : response.data.art || response.data
          setArtworks(artworksData)
        } else {
          throw new Error(response.error || 'Failed to fetch artworks')
        }
      } catch (error) {
        console.error('Failed to fetch artworks:', error)
        setError('Failed to load artworks')
        setArtworks([]) // No fallback data - show empty state
      } finally {
        setIsLoading(false)
      }
    }

    fetchArtworks()
  }, [])

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
            Discover Art You Love From the World's
            <br />
            Leading Online Gallery
          </h2>
        </motion.div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-800 h-[350px] rounded-lg"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Large artwork on top with 2 small ones below */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Large artwork */}
              {artworks[0] && (
                <div
                  className="relative group cursor-pointer rounded-lg overflow-hidden h-[350px]"
                  onClick={() => setSelectedImage(artworks[0].images[0] || "/placeholder.jpg")}
                >
                  <Image 
                    src={artworks[0].images[0] || "/placeholder.jpg"} 
                    alt={artworks[0].title} 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-80 text-white p-3 rounded-lg">
                    <h3 className="text-lg font-bold">{artworks[0].title}</h3>
                    <p className="text-gray-300 text-sm">by {artworks[0].artist.name}</p>
                    <p className="text-orange-500 font-bold text-lg">{artworks[0].price.toLocaleString()} RWF</p>
                    <span className="text-gray-400 text-sm">{artworks[0].category}</span>
                  </div>
                </div>
              )}

              {/* Bottom Row - 2 small artworks */}
              <div className="grid grid-cols-2 gap-4">
                {artworks[1] && (
                  <div
                    className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                    onClick={() => setSelectedImage(artworks[1].images[0] || "/placeholder.jpg")}
                  >
                    <Image 
                      src={artworks[1].images[0] || "/placeholder.jpg"} 
                      alt={artworks[1].title} 
                      fill 
                      className="object-cover" 
                    />
                    <div className="absolute bottom-1 left-1 bg-black bg-opacity-80 text-white p-1 rounded text-xs">
                      <h4 className="font-bold">{artworks[1].title}</h4>
                      <p className="text-gray-300">by {artworks[1].artist.name}</p>
                      <p className="text-orange-500 font-bold">{artworks[1].price.toLocaleString()} RWF</p>
                      <span className="text-gray-400">{artworks[1].category}</span>
                    </div>
                  </div>
                )}

                {artworks[2] && (
                  <div
                    className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                    onClick={() => setSelectedImage(artworks[2].images[0] || "/placeholder.jpg")}
                  >
                    <Image 
                      src={artworks[2].images[0] || "/placeholder.jpg"} 
                      alt={artworks[2].title} 
                      fill 
                      className="object-cover" 
                    />
                    <div className="absolute bottom-1 left-1 bg-black bg-opacity-80 text-white p-1 rounded text-xs">
                      <h4 className="font-bold">{artworks[2].title}</h4>
                      <p className="text-gray-300">by {artworks[2].artist.name}</p>
                      <p className="text-orange-500 font-bold">{artworks[2].price.toLocaleString()} RWF</p>
                      <span className="text-gray-400">{artworks[2].category}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Column - 2 small on top with large one below */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Top Row - 2 small artworks */}
              <div className="grid grid-cols-2 gap-4">
                {artworks[3] && (
                  <div
                    className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                    onClick={() => setSelectedImage(artworks[3].images[0] || "/placeholder.jpg")}
                  >
                    <Image 
                      src={artworks[3].images[0] || "/placeholder.jpg"} 
                      alt={artworks[3].title} 
                      fill 
                      className="object-cover" 
                    />
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-80 text-white p-2 rounded">
                      <h4 className="font-bold text-sm">{artworks[3].title}</h4>
                      <p className="text-xs text-gray-300">by {artworks[3].artist.name}</p>
                      <p className="text-orange-500 font-bold text-sm">{artworks[3].price.toLocaleString()} RWF</p>
                      <span className="text-gray-400 text-xs">{artworks[3].category}</span>
                    </div>
                  </div>
                )}

                {artworks[4] && (
                  <div
                    className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                    onClick={() => setSelectedImage(artworks[4].images[0] || "/placeholder.jpg")}
                  >
                    <Image 
                      src={artworks[4].images[0] || "/placeholder.jpg"} 
                      alt={artworks[4].title} 
                      fill 
                      className="object-cover" 
                    />
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-80 text-white p-2 rounded">
                      <h4 className="font-bold text-sm">{artworks[4].title}</h4>
                      <p className="text-xs text-gray-300">by {artworks[4].artist.name}</p>
                      <p className="text-orange-500 font-bold text-sm">{artworks[4].price.toLocaleString()} RWF</p>
                      <span className="text-gray-400 text-xs">{artworks[4].category}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Large artwork */}
              {artworks[5] && (
                <div
                  className="relative group cursor-pointer rounded-lg overflow-hidden h-[350px]"
                  onClick={() => setSelectedImage(artworks[5].images[0] || "/placeholder.jpg")}
                >
                  <Image 
                    src={artworks[5].images[0] || "/placeholder.jpg"} 
                    alt={artworks[5].title} 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-80 text-white p-3 rounded-lg">
                    <h4 className="font-bold text-lg">{artworks[5].title}</h4>
                    <p className="text-sm text-gray-300">by {artworks[5].artist.name}</p>
                    <p className="text-orange-500 font-bold text-lg">{artworks[5].price.toLocaleString()} RWF</p>
                    <span className="text-gray-400 text-sm">{artworks[5].category}</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="text-orange-500 font-medium hover:text-orange-400 transition-colors border-b border-orange-500">
            View Complete Collection
          </button>
        </motion.div>
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-full"
          >
            <Image
              src={selectedImage || "/placeholder.svg"}
              alt="Enlarged artwork"
              width={800}
              height={600}
              className="rounded-lg max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-70"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}