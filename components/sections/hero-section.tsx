"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ChevronDown, Sparkles, MapPin, Star } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white pt-20">
      {/* Background Image with Parallax & Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90"
          alt="Hotel Sai Plaza Exterior"
          fill
          priority
          className="object-cover object-center transform scale-105 animate-pulse-glow"
        />
        {/* Dark Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-radial-gradient from-gold-500/10 via-transparent to-black/80" />
      </div>

      {/* Floating Gold Sparkle & Geometry Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-24 h-24 rounded-full border border-gold-500/20 bg-gold-500/5 backdrop-blur-xs hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-12 w-32 h-32 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-xs hidden md:block"
        />
        <div className="absolute top-1/3 right-1/4 text-gold-400/30 animate-pulse">
          <Sparkles className="w-12 h-12" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        {/* Star Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md"
        >
          <div className="flex text-gold-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-gold-400" />
            ))}
          </div>
          <span>Premier Luxury Hotel & Banquet</span>
        </motion.div>

        {/* Animated Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight text-white mb-6"
        >
          Experience Luxury <br />
          <span className="gold-gradient-text">Like Never Before</span>
        </motion.h1>

        {/* Sub Heading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-200 max-w-2xl font-sans font-light leading-relaxed mb-10"
        >
          {HOTEL_INFO.subHeading}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link href="/book" className="w-full sm:w-auto">
            <Button variant="gold" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-3 group">
              <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Book Your Stay</span>
            </Button>
          </Link>
          <Link href="/rooms" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/40 text-white hover:bg-white hover:text-black">
              Explore Rooms
            </Button>
          </Link>
        </motion.div>

        {/* Location pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8 flex items-center text-xs sm:text-sm text-gray-300 bg-black/40 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md"
        >
          <MapPin className="w-4 h-4 text-gold-400 mr-2" />
          <span>Near Akbarpur Railway Station, Ambedkar Nagar, UP</span>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
        onClick={() => {
          window.scrollTo({ top: window.innerHeight - 80, behavior: "smooth" });
        }}
      >
        <span className="text-[10px] uppercase tracking-widest text-gold-400 font-medium mb-2">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-8 h-12 rounded-full border-2 border-gold-500/50 flex justify-center pt-2 bg-black/30 backdrop-blur-xs"
        >
          <ChevronDown className="w-5 h-5 text-gold-400" />
        </motion.div>
      </motion.div>
    </section>
  );
};
