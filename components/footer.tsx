"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Footer() {
  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="bg-gray-900 text-white py-16 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-orange-500 text-xl font-bold mb-4">ArtVault</h3>
            <p className="text-gray-300 leading-relaxed">
              Curating exceptional art experiences since 2010. Discover, collect, and cherish masterpieces that speak to
              your soul.
            </p>
          </div>

          <div>
            <h3 className="text-orange-500 text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/artist" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Artist
                </Link>
              </li>
              <li>
                <Link href="/collection" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="/commissions" className="text-gray-300 hover:text-orange-500 transition-colors">
                  Commissions
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-orange-500 transition-colors">
                  About us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-orange-500 text-xl font-bold mb-4">Contact us</h3>
            <div className="space-y-2 text-gray-300">
              <p>123 Art District, Creative City, AC 12345</p>
              <p>+1 (555) 123-4567</p>
              <p>hello@artvault.com</p>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
