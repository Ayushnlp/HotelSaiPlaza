"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Users, CalendarCheck, Utensils, Music, CheckCircle2, ArrowRight } from "lucide-react";
import { BANQUET_PACKAGES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const BanquetSection = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-luxury-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="gold">Grand Banquet & Event Venue</Badge>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Host Unforgettable <br />
              <span className="gold-gradient-text">Weddings & Celebrations</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              Our expansive, centrally air-conditioned banquet hall is Ambedkar Nagar premier venue for grand marriages, birthday celebrations, corporate conferences, and musical receptions.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white dark:bg-luxury-card border border-gold-500/20 shadow-sm">
                <Users className="w-6 h-6 text-gold-500 mb-2" />
                <h4 className="font-serif font-bold text-gray-900 dark:text-white text-lg">1200+ Capacity</h4>
                <p className="text-xs text-gray-500">Spacious hall with customizable seating configurations.</p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-luxury-card border border-gold-500/20 shadow-sm">
                <Utensils className="w-6 h-6 text-gold-500 mb-2" />
                <h4 className="font-serif font-bold text-gray-900 dark:text-white text-lg">In-House Catering</h4>
                <p className="text-xs text-gray-500">Multi-course buffet menus prepared fresh by top chefs.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link href="/banquet-hall">
                <Button variant="gold" className="flex items-center gap-2">
                  <span>Explore Event Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-96 sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-gold-500/40">
              <Image
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80"
                alt="Grand Banquet Hall Setup"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/60 backdrop-blur-md border border-gold-500/30 text-white">
                <p className="text-lg font-serif font-bold text-gold-400">Sai Plaza Grand Celebration Hall</p>
                <p className="text-xs text-gray-300">Centralized AC • Crystal Chandeliers • Stage & DJ Setup</p>
              </div>
            </div>
          </div>
        </div>

        {/* Packages Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BANQUET_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-40 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-xs text-gold-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    {pkg.type}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {pkg.title}
                </h3>
                <p className="text-xs text-gold-500 font-semibold mb-3">
                  Capacity: {pkg.capacity}
                </p>

                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400 mb-4">
                  {pkg.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={`/contact?subject=Banquet%20Inquiry%20-${encodeURIComponent(pkg.title)}`}>
                <Button variant="outline" size="sm" className="w-full justify-center">
                  Book Venue
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
