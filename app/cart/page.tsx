"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import apiService from "@/lib/api"
import Header from "@/components/user/header"
import Footer from "@/components/user/footer"

interface CartItem {
  _id: string
  art: {
    _id: string
    title: string
    price: number
    images: string[]
    artist: {
      name: string
    }
  }
  quantity: number
}

export default function CartPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    // Redirect if not logged in or not a buyer
    if (user && user.role !== "buyer") {
      router.push("/")
      return
    }
    
    if (user) {
      fetchCart()
    }
  }, [user, router])

  const fetchCart = async () => {
    try {
      setError(null)
      const response = await apiService.getCart()
      
      if (response.success && response.data) {
        // Handle backend response format - cart.items contains the cart items
        const cartData = response.data.items || response.data
        setCartItems(cartData)
      } else {
        throw new Error(response.error || 'Failed to fetch cart')
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error)
      setError('Failed to load cart items')
      setCartItems([]) // No fallback data - show empty state
    } finally {
      setIsLoading(false)
    }
  }

  const removeFromCart = async (artId: string) => {
    try {
      const response = await apiService.removeFromCart(artId)
      if (response.success) {
        setCartItems(prev => prev.filter(item => item.art._id !== artId))
      } else {
        alert(response.error || 'Failed to remove item from cart')
      }
    } catch (error) {
      console.error('Failed to remove item:', error)
      alert('Failed to remove item from cart. Please try again.')
    }
  }

  const clearCart = async () => {
    try {
      const response = await apiService.clearCart()
      if (response.success) {
        setCartItems([])
      } else {
        alert(response.error || 'Failed to clear cart')
      }
    } catch (error) {
      console.error('Failed to clear cart:', error)
      alert('Failed to clear cart. Please try again.')
    }
  }

  const checkout = async () => {
    try {
      const response = await apiService.checkout()
      if (response.success) {
        setCartItems([])
        alert('Order placed successfully!')
      } else {
        alert(response.error || 'Failed to place order')
      }
    } catch (error) {
      console.error('Failed to checkout:', error)
      alert('Failed to place order. Please try again.')
    }
  }

  const total = cartItems.reduce((sum, item) => sum + (item.art.price * item.quantity), 0)

  // Show login prompt if not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main className="pt-20">
          <div className="max-w-md mx-auto px-6 py-12 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Login Required</h2>
            <p className="text-gray-400 mb-6">Please log in to view your cart</p>
            <Link
              href="/login"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Login
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Show access denied if not a buyer
  if (user.role !== "buyer") {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main className="pt-20">
          <div className="max-w-md mx-auto px-6 py-12 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
            <p className="text-gray-400 mb-6">This page is for buyers only</p>
            <Link
              href="/"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p>Loading cart...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-orange-500 hover:text-orange-400 mr-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Continue Shopping
            </Link>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Shopping Cart</h1>
            <p className="text-gray-400 text-lg">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </motion.div>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {cartItems.length === 0 ? (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12"
            >
              <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-gray-400 mb-6">Add some beautiful artworks to get started!</p>
              <Link
                href="/shop"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Browse Artworks
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-gray-900 rounded-lg p-6 flex items-center space-x-4"
                    >
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <Image
                          src={item.art.images[0] || "/placeholder.jpg"}
                          alt={item.art.title}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{item.art.title}</h3>
                        <p className="text-gray-400 text-sm mb-2">by {item.art.artist.name}</p>
                        <p className="text-orange-500 font-bold text-lg">
                          {item.art.price.toLocaleString()} RWF
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.art._id)}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400 hover:bg-opacity-20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                </div>

                {cartItems.length > 0 && (
                  <div className="mt-6">
                    <button
                      onClick={clearCart}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Clear Cart
                    </button>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-gray-900 rounded-lg p-6 sticky top-8"
                >
                  <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{total.toLocaleString()} RWF</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3">
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>{total.toLocaleString()} RWF</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={checkout}
                    className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
} 