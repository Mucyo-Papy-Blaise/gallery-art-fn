"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function FindArtSection() {
  return (
    <section className="py-20 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Find Art You Love
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              KIGALI Art, we make it our mission to help you discover and buy from the best emerging artists around the
              world. Whether you're looking to discover a new artist, add a statement piece to your home, or commemorate
              an important life event, KIGALI Art is your portal to thousands of original works by today's top artists.
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Chief Curator & VP, Art Advisory</h3>
              <button className="bg-orange-500 text-white px-8 py-3 rounded-md font-medium hover:bg-orange-600 transition-colors uppercase tracking-wide">
                WORK WITH AN ART ADVISOR
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative w-96 h-64"
          >
            {/* Left image - rotated and positioned */}
            <div className="absolute top-0 left-0 w-48 h-56 transform -rotate-6 z-10">
              <Image
                src="/art.png"
                alt="Art gallery scene"
                fill
                className="rounded-lg object-cover shadow-lg"
              />
            </div>
            
            {/* Right image - rotated differently and overlapping */}
            <div className="absolute top-8 right-0 w-40 h-48 transform rotate-12 z-20">
              <Image
                src="/art1.jpg"
                alt="Gallery visitors"
                fill
                className="rounded-lg object-cover shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}