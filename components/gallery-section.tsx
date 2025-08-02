"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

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
            <div
              className="relative group cursor-pointer rounded-lg overflow-hidden h-[350px]"
              onClick={() => setSelectedImage("/art.png")}
            >
              <Image src="/art.png" alt="Crimson Reverie" fill className="object-cover" />
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-80 text-white p-3 rounded-lg">
                <h3 className="text-lg font-bold">Crimson Reverie</h3>
                <p className="text-gray-300 text-sm">by Mucyo Art</p>
                <p className="text-orange-500 font-bold text-lg">150,000 RWF</p>
                <span className="text-gray-400 text-sm">abstract</span>
              </div>
            </div>

            {/* Bottom Row - 2 small artworks */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                onClick={() => setSelectedImage("/art5.png")}
              >
                <Image src="/art5.png" alt="Digital Dreams" fill className="object-cover" />
                <div className="absolute bottom-1 left-1 bg-black bg-opacity-80 text-white p-1 rounded text-xs">
                  <h4 className="font-bold">Digital Dreams</h4>
                  <p className="text-gray-300">by Rwigara Art</p>
                  <p className="text-orange-500 font-bold">20,000 RWF</p>
                  <span className="text-gray-400">abstract</span>
                </div>
              </div>

              <div
                className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                onClick={() => setSelectedImage("/art1.jpg")}
              >
                <Image src="/art1.jpg" alt="Digital Dreams" fill className="object-cover" />
                <div className="absolute bottom-1 left-1 bg-black bg-opacity-80 text-white p-1 rounded text-xs">
                  <h4 className="font-bold">Digital Dreams</h4>
                  <p className="text-gray-300">by Rwigara Art</p>
                  <p className="text-orange-500 font-bold">24,000 RWF</p>
                  <span className="text-gray-400">abstract</span>
                </div>
              </div>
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
              <div
                className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                onClick={() => setSelectedImage("/art1.jpg")}
              >
                <Image src="/art1.jpg" alt="Digital Dreams" fill className="object-cover" />
                <div className="absolute bottom-2 left-2 bg-black bg-opacity-80 text-white p-2 rounded">
                  <h4 className="font-bold text-sm">Digital Dreams</h4>
                  <p className="text-xs text-gray-300">by Rwigara Art</p>
                  <p className="text-orange-500 font-bold text-sm">20,000 RWF</p>
                  <span className="text-gray-400 text-xs">abstract</span>
                </div>
              </div>

              <div
                className="relative group cursor-pointer rounded-lg overflow-hidden h-[120px]"
                onClick={() => setSelectedImage("/art3.png")}
              >
                <Image src="/art3.png" alt="Digital Dreams" fill className="object-cover" />
                <div className="absolute bottom-2 left-2 bg-black bg-opacity-80 text-white p-2 rounded">
                  <h4 className="font-bold text-sm">Digital Dreams</h4>
                  <p className="text-xs text-gray-300">by Rwigara Art</p>
                  <p className="text-orange-500 font-bold text-sm">20,000 RWF</p>
                  <span className="text-gray-400 text-xs">abstract</span>
                </div>
              </div>
            </div>

            {/* Large artwork */}
            <div
              className="relative group cursor-pointer rounded-lg overflow-hidden h-[350px]"
              onClick={() => setSelectedImage("/art4.png")}
            >
              <Image src="/art4.png" alt="Digital Dreams" fill className="object-cover" />
              <div className="absolute bottom-4 right-4 bg-black bg-opacity-80 text-white p-3 rounded-lg">
                <h4 className="font-bold text-lg">Digital Dreams</h4>
                <p className="text-sm text-gray-300">by Rwigara Art</p>
                <p className="text-orange-500 font-bold text-lg">150,000 RWF</p>
                <span className="text-gray-400 text-sm">abstract</span>
              </div>
            </div>
          </motion.div>
        </div>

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