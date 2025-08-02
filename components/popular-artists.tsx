"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Heart, MessageCircle } from "lucide-react"

export default function PopularArtists() {
  const artists = [
    {
      id: 1,
      name: "MCA - Jerron Herman",
      museum: "Museum of Contemporary",
      location: "Art Chicago",
      image: "/placeholder.svg?height=80&width=80",
      status: "Want to support?",
    },
    {
      id: 2,
      name: "MCA - Jerron Herman",
      museum: "Museum of Contemporary",
      location: "Art Chicago",
      image: "/placeholder.svg?height=80&width=80",
      status: "Want to support?",
    },
    {
      id: 3,
      name: "MCA - Jerron Herman",
      museum: "Museum of Contemporary",
      location: "Art Chicago",
      image: "/placeholder.svg?height=80&width=80",
      status: "Want to support?",
    },
  ]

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {artists.map((artist, index) => (
            <motion.div
              key={artist.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <Image
                  src={artist.image || "/placeholder.svg"}
                  alt={artist.name}
                  width={80}
                  height={80}
                  className="rounded-full"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{artist.name}</h3>
                  <p className="text-gray-400 text-sm">{artist.museum}</p>
                  <p className="text-gray-400 text-sm">{artist.location}</p>
                  <p className="text-orange-500 text-sm mt-2">{artist.status}</p>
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
