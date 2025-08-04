"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Edit, Trash2, MoreHorizontal } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Artwork {
  id: string
  title: string
  artist: string
  price: number
  category: string
  status: "available" | "sold" | "reserved"
  image: string
  description: string
}

export default function ArtworksPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newArtwork, setNewArtwork] = useState({
    title: "",
    artist: "",
    price: "",
    category: "",
    description: "",
  })

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await fetch("/api/admin/art", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          setArtworks(data)
        } else {
          throw new Error("API not available")
        }
      } catch (error) {
        console.log("Using mock data - API not available")
        // Mock data for demo
        setArtworks([
          {
            id: "1",
            title: "Aquatic Symphony Sculpture",
            artist: "Olga Skorokhodova",
            price: 150000,
            category: "Sculpture",
            status: "available",
            image: "/placeholder.svg?height=200&width=200",
            description: "A beautiful aquatic-themed sculpture",
          },
          {
            id: "2",
            title: "Urban Dreams",
            artist: "Marcus Rivera",
            price: 85000,
            category: "Painting",
            status: "sold",
            image: "/placeholder.svg?height=200&width=200",
            description: "Abstract urban landscape painting",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchArtworks()
  }, [])

  const filteredArtworks = artworks.filter(
    (artwork) =>
      artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddArtwork = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch("/api/admin/art", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
        body: JSON.stringify({
          ...newArtwork,
          price: Number.parseFloat(newArtwork.price),
        }),
      })

      if (response.ok) {
        const artwork = await response.json()
        setArtworks([...artworks, artwork])
      } else {
        throw new Error("API not available")
      }
    } catch (error) {
      console.log("Mock add artwork - API not available")
      // Mock adding artwork
      const mockArtwork = {
        id: Date.now().toString(),
        ...newArtwork,
        price: Number.parseFloat(newArtwork.price),
        status: "available" as const,
        image: "/placeholder.svg?height=200&width=200",
      }
      setArtworks([...artworks, mockArtwork])
    }

    setNewArtwork({ title: "", artist: "", price: "", category: "", description: "" })
    setIsAddDialogOpen(false)
  }

  const handleDeleteArtwork = async (artworkId: string) => {
    try {
      const response = await fetch(`/api/admin/art/${artworkId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      })

      if (response.ok) {
        setArtworks(artworks.filter((artwork) => artwork.id !== artworkId))
      } else {
        throw new Error("API not available")
      }
    } catch (error) {
      console.log("Mock delete artwork - API not available")
      // Mock deleting artwork
      setArtworks(artworks.filter((artwork) => artwork.id !== artworkId))
    }
  }

  if (isLoading) {
    return (
      <ProtectedRoute>
        <AdminLayout>
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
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
              <h1 className="text-2xl font-bold text-gray-900">Artworks</h1>
              <p className="text-gray-600">Manage artwork listings</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Artwork
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Artwork</DialogTitle>
                  <DialogDescription>Create a new artwork listing</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddArtwork} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newArtwork.title}
                      onChange={(e) => setNewArtwork({ ...newArtwork, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="artist">Artist</Label>
                    <Input
                      id="artist"
                      value={newArtwork.artist}
                      onChange={(e) => setNewArtwork({ ...newArtwork, artist: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (RWF)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newArtwork.price}
                      onChange={(e) => setNewArtwork({ ...newArtwork, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={newArtwork.category}
                      onValueChange={(value) => setNewArtwork({ ...newArtwork, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="painting">Painting</SelectItem>
                        <SelectItem value="sculpture">Sculpture</SelectItem>
                        <SelectItem value="photography">Photography</SelectItem>
                        <SelectItem value="digital">Digital Art</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newArtwork.description}
                      onChange={(e) => setNewArtwork({ ...newArtwork, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white">
                      Add Artwork
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Artworks</CardTitle>
              <CardDescription>{filteredArtworks.length} artworks found</CardDescription>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search artworks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArtworks.map((artwork) => (
                  <Card key={artwork.id} className="hover:shadow-md transition-shadow">
                    <div className="aspect-square relative overflow-hidden rounded-t-lg">
                      <img
                        src={artwork.image || "/placeholder.svg"}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg line-clamp-1">{artwork.title}</CardTitle>
                          <CardDescription>{artwork.artist}</CardDescription>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Artwork
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDeleteArtwork(artwork.id)} className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete Artwork
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{artwork.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge
                          variant={
                            artwork.status === "available"
                              ? "default"
                              : artwork.status === "sold"
                                ? "destructive"
                                : "secondary"
                          }
                          className={
                            artwork.status === "available"
                              ? "bg-green-100 text-green-800"
                              : artwork.status === "reserved"
                                ? "bg-orange-100 text-orange-800"
                                : ""
                          }
                        >
                          {artwork.status}
                        </Badge>
                        <span className="text-lg font-bold text-orange-600">{artwork.price.toLocaleString()} RWF</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
