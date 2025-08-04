const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

interface AuthResponse {
  token: string
  user: {
    _id: string
    name: string
    email: string
    role: 'admin' | 'artist' | 'buyer'
    bio?: string
    avatar?: string
    isActive?: boolean
  }
}

interface ProfileResponse {
  user: {
    _id: string
    name: string
    email: string
    role: 'admin' | 'artist' | 'buyer'
    bio?: string
    avatar?: string
    isActive?: boolean
  }
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'API request failed')
      }

      return { success: true, data }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  }

  // Auth endpoints
  async register(userData: { name: string; email: string; password: string }) {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...userData,
        role: 'buyer' // Explicitly set role as buyer for art gallery users
      }),
    })
  }

  async login(credentials: { email: string; password: string }) {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })
  }

  async getProfile() {
    return this.request<ProfileResponse>('/auth/profile')
  }

  async updateProfile(profileData: { name?: string; bio?: string; avatar?: string }) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    })
  }

  // Admin endpoints
  async getStats() {
    return this.request('/admin/stats')
  }

  async getUsers() {
    return this.request('/admin/users')
  }

  async createArtist(artistData: {
    name: string
    email: string
    password: string
    bio?: string
    avatar?: string
  }) {
    return this.request('/admin/artists', {
      method: 'POST',
      body: JSON.stringify({
        ...artistData,
        role: 'artist'
      }),
    })
  }

  async getArtists() {
    return this.request('/admin/artists')
  }

  async updateArtist(id: string, artistData: {
    name?: string
    email?: string
    bio?: string
    avatar?: string
    isActive?: boolean
  }) {
    return this.request(`/admin/artists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(artistData),
    })
  }

  async deleteArtist(id: string) {
    return this.request(`/admin/artists/${id}`, {
      method: 'DELETE',
    })
  }

  async createArt(artData: {
    title: string
    description: string
    artist: string
    price: number
    category: string
    medium: string
    dimensions: {
      width: number
      height: number
      depth?: number
    }
    images: string[]
    tags: string[]
    yearCreated: number
  }) {
    return this.request('/admin/art', {
      method: 'POST',
      body: JSON.stringify(artData),
    })
  }

  async createArtwork(formData: FormData) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    if (!token) {
      return { success: false, error: 'Authentication required' }
    }

    try {
      const response = await fetch(`${API_BASE_URL}/admin/art`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      })

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Failed to create artwork:', error)
      return { success: false, error: 'Failed to create artwork' }
    }
  }

  async updateArt(id: string, artData: {
    title?: string
    description?: string
    price?: number
    category?: string
    medium?: string
    dimensions?: {
      width: number
      height: number
      depth?: number
    }
    images?: string[]
    tags?: string[]
    yearCreated?: number
    status?: 'available' | 'sold' | 'reserved'
    isActive?: boolean
  }) {
    return this.request(`/admin/art/${id}`, {
      method: 'PUT',
      body: JSON.stringify(artData),
    })
  }

  async deleteArt(id: string) {
    return this.request(`/admin/art/${id}`, {
      method: 'DELETE',
    })
  }

  async updateSystemSettings(settings: any) {
    return this.request('/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    })
  }

  // Public endpoints - Updated to handle backend response format
  async getArtworks(params?: {
    search?: string
    category?: string
    page?: number
    limit?: number
  }) {
    const queryParams = new URLSearchParams()
    if (params?.search) queryParams.append('q', params.search)
    if (params?.category) queryParams.append('category', params.category)
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())

    const query = queryParams.toString()
    const response = await this.request(`/art${query ? `?${query}` : ''}`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.art || response.data // Backend returns { art: [...] }
      }
    }
    return response
  }

  async getArtwork(id: string) {
    const response = await this.request(`/art/${id}`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.art || response.data // Backend returns { art: {...} }
      }
    }
    return response
  }

  async searchArtworks(searchTerm: string, filters?: {
    category?: string
    minPrice?: number
    maxPrice?: number
    medium?: string
    tags?: string[]
  }) {
    const queryParams = new URLSearchParams()
    queryParams.append('q', searchTerm)
    
    if (filters?.category) queryParams.append('category', filters.category)
    if (filters?.minPrice) queryParams.append('minPrice', filters.minPrice.toString())
    if (filters?.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString())
    if (filters?.medium) queryParams.append('medium', filters.medium)
    if (filters?.tags) queryParams.append('tags', filters.tags.join(','))

    const response = await this.request(`/art/search?${queryParams.toString()}`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.art || response.data
      }
    }
    return response
  }

  async getArtworksByCategory(category: string) {
    const response = await this.request(`/art/category/${category}`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.art || response.data
      }
    }
    return response
  }

  async getArtists() {
    const response = await this.request('/public/artists')
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.artists || response.data
      }
    }
    return response
  }

  async getArtist(id: string) {
    const response = await this.request(`/public/artists/${id}`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.artist || response.data
      }
    }
    return response
  }

  async getArtistArtworks(artistId: string) {
    const response = await this.request(`/public/artists/${artistId}/artworks`)
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.artworks || response.data
      }
    }
    return response
  }

  // Cart endpoints - Updated to handle backend response format
  async getCart() {
    const response = await this.request('/cart')
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.cart || response.data
      }
    }
    return response
  }

  async addToCart(artId: string) {
    const response = await this.request('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ artId }),
    })
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.cart || response.data
      }
    }
    return response
  }

  async removeFromCart(artId: string) {
    const response = await this.request(`/cart/remove/${artId}`, {
      method: 'DELETE',
    })
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.cart || response.data
      }
    }
    return response
  }

  async clearCart() {
    const response = await this.request('/cart/clear', {
      method: 'DELETE',
    })
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.cart || response.data
      }
    }
    return response
  }

  async checkout() {
    return this.request('/cart/checkout', {
      method: 'POST',
    })
  }

  // Wishlist endpoints - Updated to handle backend response format
  async getWishlist() {
    const response = await this.request('/wishlist')
    
    // Handle backend response format
    if (response.success && response.data) {
      return {
        success: true,
        data: response.data.wishlist || response.data
      }
    }
    return response
  }

  async addToWishlist(artId: string) {
    return this.request('/wishlist/add', {
      method: 'POST',
      body: JSON.stringify({ artId }),
    })
  }

  async removeFromWishlist(artId: string) {
    return this.request(`/wishlist/remove/${artId}`, {
      method: 'DELETE',
    })
  }

  // User endpoints
  async getUserDashboard() {
    return this.request('/user/dashboard')
  }

  async getPurchaseHistory() {
    return this.request('/user/purchases')
  }

  // Purchase artwork
  async purchaseArtwork(artId: string) {
    return this.request(`/art/${artId}/buy`, {
      method: 'POST',
    })
  }
}

export const apiService = new ApiService()
export default apiService 