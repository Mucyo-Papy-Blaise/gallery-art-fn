"use client";

import { Search, User, ShoppingCart, LogOut, Settings, ChevronDown, Palette, Crown } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'artist':
        return <Palette className="h-4 w-4 text-purple-500" />;
      default:
        return <User className="h-4 w-4 text-blue-500" />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'artist':
        return 'Artist';
      default:
        return 'Buyer';
    }
  };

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
            href="/shop"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            About
          </Link>
          <Link
            href="/artists"
            className="hover:text-orange-500 transition-colors font-medium"
          >
            Artists
          </Link>
        </nav>

        <div className="flex items-center space-x-4 ml-8">
          <Link
            href="/cart"
            className={`p-2 rounded-full transition-colors ${
              isScrolled
                ? "hover:bg-gray-200"
                : "hover:bg-white hover:bg-opacity-20"
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
          </Link>
          
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                  isScrolled
                    ? "hover:bg-gray-200"
                    : "hover:bg-white hover:bg-opacity-20"
                }`}
              >
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-300">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="h-4 w-4 text-gray-600" />
                    </div>
                  )}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`absolute right-0 mt-2 w-64 rounded-lg shadow-lg py-2 ${
                    isScrolled ? "bg-white text-black" : "bg-gray-900 text-white"
                  }`}
                >
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-300">
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <User className="h-5 w-5 text-gray-600" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          {getRoleIcon(user.role)}
                          <span className="text-xs text-gray-500">{getRoleLabel(user.role)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    {user.role === 'admin' && (
                      <Link
                        href="/admin/dashboard"
                        className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Crown className="h-4 w-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                    
                    {user.role === 'artist' && (
                      <Link
                        href="/artist/dashboard"
                        className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Palette className="h-4 w-4" />
                        <span>Artist Dashboard</span>
                      </Link>
                    )}

                    {/* Only show profile and settings for non-admin users */}
                    {user.role !== 'admin' && (
                      <>
                        <Link
                          href="/profile"
                          className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <User className="h-4 w-4" />
                          <span>My Profile</span>
                        </Link>

                        <Link
                          href="/settings"
                          className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Settings className="h-4 w-4" />
                          <span>Settings</span>
                        </Link>
                      </>
                    )}

                    <div className="border-t border-gray-200 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 transition-colors w-full text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors font-medium"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors font-medium"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </motion.header>
  );
}
