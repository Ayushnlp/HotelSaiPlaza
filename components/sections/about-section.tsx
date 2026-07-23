"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Heart, Award, ArrowRight } from "lucide-react";
import { HOTEL_INFO, HOTEL_STATS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/counter";

export const AboutSection = () => {
  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold-500/30">
                <Image
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
                  alt="Hotel Sai Plaza Interior"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl mt-8 border-2 border-gold-500/30">
                <Image
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80"
                  alt="Hotel Sai Plaza Restaurant"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Floating Luxury Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 bg-luxury-black text-white p-6 rounded-2xl border-2 border-gold-500 shadow-gold-glow flex items-center space-x-4 max-w-xs w-full">
              <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-black font-bold flex-shrink-0">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xl font-serif font-bold text-gold-400">5-Star Standard</p>
                <p className="text-xs text-gray-300">Unmatched Hospitality in Ambedkar Nagar</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text & Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <Badge variant="gold">About Hotel Sai Plaza</Badge>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              A Legacy of <span className="gold-gradient-text">Elegance & Genuine Warmth</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              Located conveniently near Akbarpur Railway Station, <strong>Hotel Sai Plaza</strong> stands as the benchmark for luxury lodging, fine dining, and grand celebrations in Ambedkar Nagar, Uttar Pradesh.
            </p>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20">
                <h4 className="font-serif font-bold text-gold-500 text-lg mb-1">Our Vision</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">To redefine luxury hospitality in regional Uttar Pradesh through world-class amenities & personalized service.</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20">
                <h4 className="font-serif font-bold text-gold-500 text-lg mb-1">Our Mission</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">To make every guest feel like royalty with immaculate rooms, gourmet dining, and seamless transit convenience.</p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="space-y-3 pt-2">
              <h4 className="font-serif text-lg font-bold text-gray-900 dark:text-white">Why Guests Choose Us:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span>2 Mins Walk from Akbarpur Station</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span>Grand Air-Conditioned Banquet Hall</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span>Multi-Cuisine Pure Veg & Non-Veg Dining</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span>24x7 Security & Power Backup</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/about">
                <Button variant="gold" className="flex items-center gap-2">
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>

        </div>

        {/* Animated Statistics Banner */}
        <div className="mt-20 pt-12 border-t border-gray-200 dark:border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {HOTEL_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20 hover:border-gold-500/50 transition-all"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-2">
                <AnimatedCounter value={stat.count} suffix={stat.suffix} />
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
