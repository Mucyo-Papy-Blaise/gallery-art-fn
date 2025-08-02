"use client"

import { motion } from "framer-motion"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import GallerySection from "@/components/gallery-section"
import PopularArtists from "@/components/popular-artists"
import FindArtSection from "@/components/find-art-section"
import MoreToExplore from "@/components/more-to-explore"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <HeroSection />
        <GallerySection />
        <PopularArtists />
        <FindArtSection />
        <MoreToExplore />
      </motion.main>
      <Footer />
    </div>
  )
}
