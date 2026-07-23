"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, ShieldCheck, HeartHandshake, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { AboutSection } from "@/components/sections/about-section";
import { HOTEL_INFO, HOTEL_STATS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-white dark:bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Our Hospitality Story
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Welcome to <span className="gold-gradient-text">Hotel Sai Plaza</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            For over a decade, we have been crafting timeless luxury experiences, royal wedding celebrations, and serene stays near Akbarpur Railway Station.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative h-96 sm:h-[450px] w-full rounded-3xl overflow-hidden mb-16 shadow-2xl border-2 border-gold-500/30">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
            alt="Hotel Sai Plaza Grand Front View"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
              Established Luxury Landmark
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold">
              Ambedkar Nagar Premier 5-Star Experience
            </h2>
          </div>
        </div>

        {/* Embedded About Details */}
        <AboutSection />

        {/* Hospitality Pillars */}
        <div className="mt-20 pt-16 border-t border-gray-200 dark:border-gray-800">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">
              Pillars of <span className="gold-gradient-text">Sai Hospitality</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl glass-card border border-gold-500/20 text-center">
              <ShieldCheck className="w-12 h-12 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-xl text-gray-900 dark:text-white mb-2">Immaculate Hygiene</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Strict 100-point sanitization protocols for all guest rooms, dining cutlery, and banquet linens.</p>
            </div>
            <div className="p-8 rounded-2xl glass-card border border-gold-500/20 text-center">
              <Award className="w-12 h-12 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-xl text-gray-900 dark:text-white mb-2">Gold Standard Comfort</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Orthopedic mattresses, blackout velvet curtains, climate control, and high-speed Wi-Fi.</p>
            </div>
            <div className="p-8 rounded-2xl glass-card border border-gold-500/20 text-center">
              <HeartHandshake className="w-12 h-12 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif font-bold text-xl text-gray-900 dark:text-white mb-2">Atithi Devo Bhava</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Guiding philosophy treat every guest as God with prompt 24/7 service & respectful Indian warmth.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
