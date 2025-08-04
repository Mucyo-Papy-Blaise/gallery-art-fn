"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Edit, Trash2, User, Mail, Palette } from "lucide-react"
import apiService from "@/lib/api"

interface Artist {
  _id: string
  name: string
  email: string
  bio?: string
  avatar?: string
  isActive: boolean
  createdAt: string
}

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newArtist, setNewArtist] = useState({
    name: "",
    email: "",
    password: "",
    bio: ""
  })

  useEffect(() => {
    fetchArtists()
  }, [])

  const fetchArtists = async () => {
    try {
      const response = await apiService.getArtists()
      if (response.success && response.data) {
        setArtists(response.data)
      } else {
        // Mock data for demonstration
        setArtists([
          {
            _id: "1",
            name: "Olga Skorokhodova",
            email: "olga@artgallery.com",
            bio: "Contemporary artist specializing in abstract expressionism",
            avatar: "/artist1.jpg",
            isActive: true,
            createdAt: "2024-01-15"
          },
          {
            _id: "2",
            name: "Michael Chen",
            email: "michael@artgallery.com",
            bio: "Digital artist creating stunning visual experiences",
            avatar: "/artist2.jpg",
            isActive: true,
            createdAt: "2024-01-20"
          }
        ])
      }
    } catch (error) {
      console.error('Failed to fetch artists:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateArtist = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)
    setMessage(null)

    try {
      const response = await apiService.createArtist(newArtist)
      if (response.success) {
        setMessage({ type: "success", text: "Artist created successfully!" })
        setShowCreateDialog(false)
        setNewArtist({ name: "", email: "", password: "", bio: "" })
        fetchArtists()
      } else {
        setMessage({ type: "error", text: response.error || "Failed to create artist" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred while creating artist" })
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteArtist = async (artistId: string) => {
    if (confirm("Are you sure you want to delete this artist?")) {
      try {
        const response = await apiService.deleteArtist(artistId)
        if (response.success) {
          setMessage({ type: "success", text: "Artist deleted successfully!" })
          fetchArtists()
        } else {
          setMessage({ type: "error", text: "Failed to delete artist" })
        }
      } catch (error) {
        setMessage({ type: "error", text: "An error occurred while deleting artist" })
      }
    }
  }

  if (isLoading) {
    return (
      <ProtectedRoute>
        <AdminLayout>
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </AdminLayout>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Artists</h1>
              <p className="text-gray-600">Manage artists and their accounts</p>
            </div>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Artist
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Artist</DialogTitle>
                  <DialogDescription>
                    Add a new artist to the platform. They will receive login credentials.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateArtist} className="space-y-4">
                  {message && (
                    <Alert variant={message.type === "success" ? "default" : "destructive"}>
                      <AlertDescription>{message.text}</AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={newArtist.name}
                      onChange={(e) => setNewArtist(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter artist's full name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newArtist.email}
                      onChange={(e) => setNewArtist(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter artist's email"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Temporary Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={newArtist.password}
                      onChange={(e) => setNewArtist(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="Set temporary password"
                      required
                    />
                    <p className="text-sm text-gray-500">Artist will be prompted to change this on first login</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={newArtist.bio}
                      onChange={(e) => setNewArtist(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Artist's bio or description"
                      rows={3}
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowCreateDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isCreating} className="bg-orange-500 hover:bg-orange-600">
                      {isCreating ? "Creating..." : "Create Artist"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {message && (
            <Alert variant={message.type === "success" ? "default" : "destructive"}>
              <AlertDescription>{message.text}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((artist) => (
              <Card key={artist._id}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Palette className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{artist.name}</CardTitle>
                      <CardDescription className="flex items-center">
                        <Mail className="w-3 h-3 mr-1" />
                        {artist.email}
                      </CardDescription>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteArtist(artist._id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {artist.bio && (
                    <p className="text-sm text-gray-600 mb-3">{artist.bio}</p>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      artist.isActive 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {artist.isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-gray-500">
                      Joined {new Date(artist.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {artists.length === 0 && (
            <div className="text-center py-12">
              <Palette className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No artists yet</h3>
              <p className="text-gray-600">Start by adding your first artist to the platform.</p>
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
