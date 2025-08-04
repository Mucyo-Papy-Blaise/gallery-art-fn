"use client"

import { motion } from "framer-motion"
import Header from "@/components/user/header"
import HeroSection from "@/components/user/hero-section"
import GallerySection from "@/components/user/gallery-section"
import PopularArtists from "@/components/user/popular-artists"
import FindArtSection from "@/components/user/find-art-section"
import MoreToExplore from "@/components/user/more-to-explore"
import Footer from "@/components/user/footer"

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
