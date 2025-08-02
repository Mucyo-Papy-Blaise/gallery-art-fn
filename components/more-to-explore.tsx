"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Play, Plus, X } from "lucide-react"

export default function MoreToExplore() {
  const [currentIndex, setCurrentIndex] = useState(2) // Start with center video (index 2)
  const [progress, setProgress] = useState(0)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  const videos = [
    {
      id: 1,
      title: "Art & Mental Health",
      description: "Discover how art therapy and creative expression can significantly improve mental wellbeing and emotional healing...",
      thumbnail: "/art.png",
      videoUrl: "#"
    },
    {
      id: 2,
      title: "Modern Art Techniques", 
      description: "Explore contemporary art methods and how modern artists are pushing the boundaries of traditional mediums...",
      thumbnail: "/art1.jpg",
      videoUrl: "#"
    },
    {
      id: 3,
      title: "Want to study art?",
      description: "According to a recent survey by University College London, looking at a beautiful work of art impacts the brain in the same way as falling in love with a person...",
      thumbnail: "/art.png",
      videoUrl: "#"
    },
    {
      id: 4,
      title: "Art History Revealed",
      description: "Journey through centuries of artistic evolution and discover the stories behind the world's most famous masterpieces...",
      thumbnail: "/art.png",
      videoUrl: "#"
    },
    {
      id: 5,
      title: "Digital Art Revolution",
      description: "See how technology is transforming the art world and creating new possibilities for creative expression...",
      thumbnail: "/art.png",
      videoUrl: "#"
    }
  ]

  // Auto progress timer
  useEffect(() => {
    if (!isVideoOpen) {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextVideo()
            return 0
          }
          return prev + 1
        })
      }, 100) // 10 seconds total

      return () => clearInterval(timer)
    }
  }, [currentIndex, isVideoOpen])

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length)
    setProgress(0)
  }

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length)
    setProgress(0)
  }

  const getVideoIndex = (offset: number) => {
    return (currentIndex + offset + videos.length) % videos.length
  }

  const openVideo = () => {
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
  }

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-2 text-white">More to Explore</h2>
          <p className="text-gray-400">More about our art</p>
        </motion.div>

        <div className="relative">
          {/* Five Video Grid Layout */}
          <div className="grid grid-cols-8 gap-4 h-80">
            {/* First blurred image */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onClick={prevVideo}
            >
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src={videos[getVideoIndex(-2)].thumbnail}
                  alt="Explore item"
                  fill
                  className="object-cover blur-sm opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all"
                  >
                    <Plus className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Second blurred image */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onClick={prevVideo}
            >
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src={videos[getVideoIndex(-1)].thumbnail}
                  alt="Explore item"
                  fill
                  className="object-cover blur-sm opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all"
                  >
                    <Plus className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Central featured video - spans 4 columns */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="col-span-4 relative group cursor-pointer"
              onClick={openVideo}
            >
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src={videos[currentIndex].thumbnail}
                  alt={videos[currentIndex].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent">
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-full px-3 py-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-white text-sm">Watch the video</span>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-white text-xl font-bold mb-2">{videos[currentIndex].title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {videos[currentIndex].description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Fourth blurred image */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onClick={nextVideo}
            >
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src={videos[getVideoIndex(1)].thumbnail}
                  alt="Explore item"
                  fill
                  className="object-cover blur-sm opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all"
                  >
                    <Plus className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Fifth blurred image */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer"
              onClick={nextVideo}
            >
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src={videos[getVideoIndex(2)].thumbnail}
                  alt="Explore item"
                  fill
                  className="object-cover blur-sm opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all"
                  >
                    <Plus className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <div className="w-full bg-gray-800 rounded-full h-1">
              <motion.div
                className="bg-white h-1 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Popup */}
      {isVideoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeVideo}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl w-full aspect-video bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Player Placeholder */}
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <div className="text-center">
                <Play className="w-16 h-16 text-white mx-auto mb-4" />
                <h3 className="text-white text-xl font-bold mb-2">{videos[currentIndex].title}</h3>
                <p className="text-gray-400">Video would play here</p>
              </div>
            </div>
            
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 hover:bg-black hover:bg-opacity-70 rounded-full w-10 h-10 flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}