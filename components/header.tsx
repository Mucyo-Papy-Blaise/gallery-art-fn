"use client";

import { Search, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-white text-black shadow-lg"
          : "bg-black/60 text-white"
      }`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          NJTALENTS LTD
        </Link>

        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${
                isScrolled ? "text-gray-400" : "text-gray-300"
              }`}
            />
            <input
              type="text"
              placeholder="Search art or artist"
              className={`w-full pl-10 pr-4 py-2 border-2 border-orange-500 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-300 ${
                isScrolled
                  ? "bg-white text-black"
                  : "bg-white bg-opacity-20 text-white placeholder-gray-300 backdrop-blur-sm"
              }`}
            />
          </div>
        </div>

        <nav className="flex items-center space-x-8">
          <Link
            href="/paintings"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Paintings
          </Link>
          <Link
            href="/sculpture"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Sculpture
          </Link>
          <Link
            href="/drawings"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Drawings
          </Link>
          <Link
            href="/trade"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Trade
          </Link>
          <Link
            href="/inspiration"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Inspiration
          </Link>
        </nav>

        <div className="flex items-center space-x-4 ml-8">
          <button
            className={`p-2 rounded-full transition-colors ${
              isScrolled
                ? "hover:bg-gray-200"
                : "hover:bg-white hover:bg-opacity-20"
            }`}
          >
            <User className="w-5 h-5" />
          </button>
          <button
            className={`p-2 rounded-full transition-colors ${
              isScrolled
                ? "hover:bg-gray-200"
                : "hover:bg-white hover:bg-opacity-20"
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors font-medium">
            Login
          </button>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors font-medium">
            Create Account
          </button>
        </div>
      </div>
    </motion.header>
  );
}
