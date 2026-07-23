"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Calendar, Crown, MapPin } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Rooms", href: "/rooms" },
  { name: "Restaurant", href: "/restaurant" },
  { name: "Banquet Hall", href: "/banquet-hall" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner Bar */}
      <div className="bg-luxury-black text-gray-300 text-xs py-2 px-4 border-b border-gold-500/20 hidden md:block z-40 relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-gold-400">
              <MapPin className="w-3.5 h-3.5 mr-1" />
              {HOTEL_INFO.location}
            </span>
            <span className="text-gray-400">|</span>
            <span>Check-In: {HOTEL_INFO.checkInTime}</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href={`tel:${HOTEL_INFO.phone}`} className="flex items-center hover:text-gold-400 transition-colors">
              <Phone className="w-3.5 h-3.5 mr-1 text-gold-400" />
              {HOTEL_INFO.phone}
            </a>
            <span className="bg-gold-500/20 text-gold-300 px-2.5 py-0.5 rounded-full font-medium">
              ★ 5-Star Experience
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-white/85 dark:bg-luxury-black/90 backdrop-blur-md shadow-lg border-b border-gold-500/20 py-3"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-black font-bold shadow-gold-glow group-hover:scale-105 transition-transform duration-300">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-gold-500 block leading-tight">
                {HOTEL_INFO.name}
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gray-400 dark:text-gray-300 font-sans block">
                Luxury Hotel & Banquets
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-all duration-300 relative py-1 ${
                    isActive
                      ? "text-gold-500 font-semibold"
                      : isScrolled
                      ? "text-gray-800 dark:text-gray-200 hover:text-gold-500"
                      : "text-white hover:text-gold-400"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Theme Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/book">
              <Button variant="gold" size="sm" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Book Now</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-luxury-black border-l border-gold-500/30 z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gold-500/20">
                  <div className="flex items-center space-x-2">
                    <Crown className="w-6 h-6 text-gold-500" />
                    <span className="font-serif text-xl font-bold text-gold-500">
                      {HOTEL_INFO.name}
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Mobile Menu"
                    className="p-2 text-gray-400 hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-4">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-lg font-medium py-2 px-4 rounded-xl transition-all ${
                          isActive
                            ? "bg-gold-500/20 text-gold-400 font-semibold border-l-4 border-gold-500"
                            : "text-gray-300 hover:bg-gray-800 hover:text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-gold-500/20 flex flex-col space-y-4">
                <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="gold" className="w-full justify-center">
                    Book Now
                  </Button>
                </Link>
                <div className="text-xs text-center text-gray-400">
                  <p>Near Akbarpur Railway Station</p>
                  <p className="mt-1 text-gold-400 font-semibold">{HOTEL_INFO.phone}</p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
