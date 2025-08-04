"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Search, Filter, Heart, ShoppingCart, X, Info } from "lucide-react"
import apiService from "@/lib/api"
import Header from "@/components/user/header"
import Footer from "@/components/user/footer"
import { useAuth } from "@/contexts/auth-context"

interface Artwork {
  _id: string
  title: string
  description: string
  price: number
  category: string
  medium: string
  images: string[]
  artist: {
    _id: string
    name: string
    bio?: string
    avatar?: string
  }
  status: 'available' | 'sold' | 'reserved'
  yearCreated: number
  tags?: string[]
  dimensions?: {
    width: number
    height: number
    depth?: number
  }
}

export default function ShopPage() {
  const { user } = useAuth()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)

  // Filter states
  const [filters, setFilters] = useState({
    sort: "recommended",
    search: "",
    category: "",
    priceRange: "",
    style: "",
  })

  useEffect(() => {
    fetchArtworks()
  }, [])

  const fetchArtworks = async (searchParams?: {
    search?: string
    category?: string
    minPrice?: number
    maxPrice?: number
  }) => {
    try {
      setLoading(true)
      setError(null)

      let response
      if (searchParams?.search) {
        // Use search endpoint if search term is provided
        response = await apiService.searchArtworks(searchParams.search, {
          category: searchParams.category,
          minPrice: searchParams.minPrice,
          maxPrice: searchParams.maxPrice,
        })
      } else {
        // Use regular artworks endpoint
        response = await apiService.getArtworks({
          category: searchParams?.category,
          limit: 50
        })
      }

      if (response.success && response.data) {
        const artworksData = Array.isArray(response.data) ? response.data : response.data.art || response.data
        setArtworks(artworksData)
      } else {
        throw new Error(response.error || 'Failed to fetch artworks')
      }
    } catch (error) {
      console.error("Error fetching artworks:", error)
      setError('Failed to load artworks')
      setArtworks([]) // No fallback data - show empty state
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }))
  }

  const handleSearch = async () => {
    if (!filters.search.trim()) {
      fetchArtworks()
      return
    }

    setSearchLoading(true)
    try {
      const searchParams: any = { search: filters.search }
      if (filters.category) searchParams.category = filters.category
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number)
        if (filters.priceRange === "500000+") {
          searchParams.minPrice = 500000
        } else if (max) {
          searchParams.minPrice = min
          searchParams.maxPrice = max
        } else {
          searchParams.maxPrice = min
        }
      }

      await fetchArtworks(searchParams)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setSearchLoading(false)
    }
  }

  // Filter artworks based on current filters
  const filteredArtworks = artworks.filter((artwork) => {
    const matchesSearch = !filters.search || 
      artwork.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      artwork.artist.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      artwork.category.toLowerCase().includes(filters.search.toLowerCase())
    
    const matchesCategory = !filters.category || artwork.category === filters.category
    
    // Price range filtering
    let matchesPriceRange = true
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      if (filters.priceRange === "500000+") {
        matchesPriceRange = artwork.price >= 500000
      } else if (max) {
        matchesPriceRange = artwork.price >= min && artwork.price <= max
      } else {
        matchesPriceRange = artwork.price <= min
      }
    }
    
    return matchesSearch && matchesCategory && matchesPriceRange
  })

  // Sort artworks based on current sort filter
  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (filters.sort) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "newest":
        return b.yearCreated - a.yearCreated
      default:
        return 0 // recommended - no sorting
    }
  })

  const handleAddToCart = async (artwork: Artwork) => {
    if (!user) {
      alert('Please log in to add items to cart')
      return
    }

    try {
      const response = await apiService.addToCart(artwork._id)
      if (response.success) {
        alert('Added to cart successfully!')
      } else {
        alert(response.error || 'Failed to add to cart')
      }
    } catch (error) {
      console.error('Failed to add to cart:', error)
      alert('Failed to add to cart. Please try again.')
    }
  }

  const handleAddToWishlist = async (artwork: Artwork) => {
    if (!user) {
      alert('Please log in to add items to wishlist')
      return
    }

    try {
      const response = await apiService.addToWishlist(artwork._id)
      if (response.success) {
        alert('Added to wishlist successfully!')
      } else {
        alert(response.error || 'Failed to add to wishlist')
      }
    } catch (error) {
      console.error('Failed to add to wishlist:', error)
      alert('Failed to add to wishlist. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="pt-20">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
              <p>Loading artworks...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className={`lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-black">All Artworks</h2>
                    <p className="text-sm text-gray-600">Original Artworks For Sale</p>
                  </div>
                  <button onClick={() => setShowFilters(false)} className="lg:hidden">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mb-4">
                  <button className="text-sm text-gray-600 border border-gray-300 px-3 py-1 rounded text-center">
                    Hide Filters
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Sort */}
                  <div>
                    <h3 className="font-medium mb-3 flex items-center justify-between">
                      Sort
                      <span className="text-gray-400">▲</span>
                    </h3>
                    <div className="space-y-2">
                      {[
                        { value: "recommended", label: "Recommended" },
                        { value: "newest", label: "Date Listed: New to Old" },
                        { value: "price-low", label: "Price: Low to High" },
                        { value: "price-high", label: "Price: High to Low" },
                      ].map((option) => (
                        <label key={option.value} className="flex items-center text-sm">
                          <input
                            type="radio"
                            name="sort"
                            value={option.value}
                            checked={filters.sort === option.value}
                            onChange={(e) => handleFilterChange("sort", e.target.value)}
                            className="mr-2 w-4 h-4"
                          />
                          <span className="text-gray-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <h3 className="font-medium mb-3 flex items-center justify-between">
                      Category
                      <span className="text-gray-400">▼</span>
                    </h3>
                    <div className="space-y-2">
                      {["All", "painting", "sculpture", "photography", "digital", "drawing", "mixed-media"].map((category) => (
                        <label key={category} className="flex items-center text-sm">
                          <input
                            type="radio"
                            name="category"
                            value={category === "All" ? "" : category}
                            checked={filters.category === (category === "All" ? "" : category)}
                            onChange={(e) => handleFilterChange("category", e.target.value)}
                            className="mr-2 w-4 h-4"
                          />
                          <span className="text-gray-700 capitalize">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <h3 className="font-medium mb-3 flex items-center justify-between">
                      Price Range
                      <span className="text-gray-400">▼</span>
                    </h3>
                    <div className="space-y-2">
                      {[
                        { value: "", label: "All Prices" },
                        { value: "0-50000", label: "Under 50,000 RWF" },
                        { value: "50000-150000", label: "50,000 - 150,000 RWF" },
                        { value: "150000-500000", label: "150,000 - 500,000 RWF" },
                        { value: "500000+", label: "Over 500,000 RWF" },
                      ].map((range) => (
                        <label key={range.value} className="flex items-center text-sm">
                          <input
                            type="radio"
                            name="priceRange"
                            value={range.value}
                            checked={filters.priceRange === range.value}
                            onChange={(e) => handleFilterChange("priceRange", e.target.value)}
                            className="mr-2 w-4 h-4"
                          />
                          <span className="text-gray-700">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Style Filter */}
                  <div>
                    <h3 className="font-medium mb-3 flex items-center justify-between">
                      Style
                      <span className="text-gray-400">▼</span>
                    </h3>
                    <div className="space-y-2">
                      {["All", "abstract", "realistic", "impressionist", "modern", "contemporary"].map((style) => (
                        <label key={style} className="flex items-center text-sm">
                          <input
                            type="radio"
                            name="style"
                            value={style === "All" ? "" : style}
                            checked={filters.style === (style === "All" ? "" : style)}
                            onChange={(e) => handleFilterChange("style", e.target.value)}
                            className="mr-2 w-4 h-4"
                          />
                          <span className="text-gray-700 capitalize">{style}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Search and Mobile Filter Toggle */}
              <div className="mb-6 space-y-4">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search artworks, artists, or categories..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange("search", e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSearch}
                    disabled={searchLoading}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 disabled:opacity-50"
                  >
                    {searchLoading ? 'Searching...' : 'Search'}
                  </button>
                </div>
                
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden">
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center space-x-2 bg-white px-4 py-2 rounded-md shadow-sm border"
                  >
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-600 px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}

              {/* Results Count */}
              <div className="mb-4">
                <p className="text-gray-600">
                  Showing {sortedArtworks.length} of {artworks.length} artworks
                </p>
              </div>

              {/* Masonry Grid Layout - Pinterest Style */}
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {sortedArtworks.map((artwork) => (
                  <div
                    key={artwork._id}
                    className="bg-white rounded-lg shadow-sm overflow-hidden group hover:shadow-md transition-shadow break-inside-avoid mb-6"
                  >
                    <div className="relative">
                      <img
                        src={artwork.images[0] || "/placeholder.svg?height=300&width=250"}
                        alt={artwork.title}
                        className="w-full object-cover"
                        style={{ height: `${Math.floor(Math.random() * 200) + 200}px` }}
                      />
                      <div className="absolute top-3 right-3 flex space-x-2">
                        <button 
                          onClick={() => handleAddToWishlist(artwork)}
                          className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all shadow-sm"
                        >
                          <Heart className="h-4 w-4 text-gray-600" />
                        </button>
                        <button className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all shadow-sm">
                          <Info className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="mb-3">
                        <span className="text-xl font-bold text-gray-900">{artwork.price.toLocaleString()} RWF</span>
                      </div>

                      <h3 className="font-semibold text-gray-900 mb-2 text-lg">{artwork.title}</h3>

                      <p className="text-gray-600 mb-3">{artwork.artist.name}</p>

                      <p className="text-sm text-gray-500 mb-4">{artwork.medium}</p>

                      <button
                        onClick={() => handleAddToCart(artwork)}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-md font-semibold transition-colors flex items-center justify-center space-x-2"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {sortedArtworks.length === 0 && !loading && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No artworks found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setFilters({
                        sort: "recommended",
                        search: "",
                        category: "",
                        priceRange: "",
                        style: "",
                      })
                      fetchArtworks()
                    }}
                    className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}