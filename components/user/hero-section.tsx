"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const allImages = ["/art.png", "/art3.png", "/art4.png", "/art5.png"]
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          return 0
        }
        return prev + 2
      })
    }, 100)

    const imageInterval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % allImages.length)
      setProgress(0)
    }, 5000)

    return () => {
      clearInterval(progressInterval)
      clearInterval(imageInterval)
    }
  }, [])

  return (
    <section className="relative min-h-screen">
      {/* Background collage image */}
      <div className="absolute inset-0">
        <Image
          src="/art1.jpg"
          alt="Art collage background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start min-h-[80vh]">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8 pt-20"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-0.5 bg-orange-500"></div>
              <div className="text-white text-sm font-medium">Our Heritage</div>
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight text-white">
              Where Art
              <br />
              <span className="text-orange-500 italic">Transcends</span>
              <br />
              Reality
            </h1>

            <p className="text-gray-300 text-lg max-w-lg leading-relaxed">
              Step into a world where every brushstroke tells a story, every color evokes emotion, and every piece
              transforms your space into a sanctuary of artistic expression.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-white px-8 py-3 rounded-md font-medium hover:bg-orange-600 transition-colors"
            >
              Explore Collection
            </motion.button>

            <div className="flex space-x-16 pt-12">
              <div>
                <div className="text-4xl font-bold text-orange-500">500+</div>
                <div className="text-gray-300 text-sm">Masterpieces</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-500">50+</div>
                <div className="text-gray-300 text-sm">Artists</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-500">50+</div>
                <div className="text-gray-300 text-sm">Years Legacy</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex space-x-4 pt-20"
          >
            {/* Large central image */}
            <div className="flex-1">
              <Image
                src={allImages[currentImageIndex]}
                alt="Main artwork"
                width={300}
                height={376}
                className="rounded-lg w-full h-[376px] object-cover"
              />
              {/* Progress bar */}
              <div className="w-full bg-gray-700 h-1 rounded-full mt-3 overflow-hidden">
                <div 
                  className="h-full bg-orange-500 transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Three smaller images stacked vertically */}
            <div className="flex flex-col space-y-4 w-32">
              <Image
                src={allImages[(currentImageIndex + 1) % allImages.length]}
                alt="Art piece 1"
                width={120}
                height={120}
                className="rounded-lg h-[120px] object-cover"
              />
              <Image
                src={allImages[(currentImageIndex + 2) % allImages.length]}
                alt="Art piece 2"
                width={120}
                height={120}
                className="rounded-lg h-[120px] object-cover"
              />
              <Image
                src={allImages[(currentImageIndex + 3) % allImages.length]}
                alt="Art piece 3"
                width={120}
                height={120}
                className="rounded-lg h-[120px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20"
        >
          <h2 className="text-2xl font-bold mb-8 text-white">Shop By Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Paintings", "Abstract", "Landscapes", "Modern arts"].map((category, index) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-500 text-white px-6 py-3 rounded-md hover:border-orange-500 hover:text-orange-500 transition-colors"
              >
                {category}
              </motion.button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {["Paintings", "Abstract", "Landscapes", "Modern arts"].map((category, index) => (
              <motion.button
                key={`${category}-2`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-500 text-white px-6 py-3 rounded-md hover:border-orange-500 hover:text-orange-500 transition-colors"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}