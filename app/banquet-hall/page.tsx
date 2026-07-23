"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Users, Music, Utensils, CheckCircle2, Phone, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import { BANQUET_PACKAGES, HOTEL_INFO } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { generateWhatsAppLink, formatCurrency } from "@/lib/utils";

export default function BanquetHallPage() {
  return (
    <div className="pt-28 pb-24 bg-gray-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Grand Celebrations & Events
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Luxury Wedding Destination <span className="gold-gradient-text">Wedding Venue</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Ambedkar Nagar premier destination for royal marriages, grand receptions, birthday bash parties, and high-level corporate conferences.
          </p>
        </div>

        {/* Hero Venue Image */}
        <div className="relative h-96 sm:h-[480px] w-full rounded-3xl overflow-hidden mb-16 shadow-2xl border-2 border-gold-500/30">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"
            alt="Sai Plaza Grand Banquet Setup"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row justify-between items-end gap-4">
            <div>
              <span className="bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Centralized AC • Up to 1200 Guests
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                Sai Imperial Celebration Hall
              </h2>
            </div>
            <Link href="/contact?subject=Banquet%20Inquiry">
              <Button variant="gold" size="lg" className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>Inquire Venue Dates</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Specs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="p-6 rounded-2xl glass-card border border-gold-500/20 text-center">
            <Users className="w-10 h-10 text-gold-500 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white">Capacity</h3>
            <p className="text-xs text-gray-500 mt-1">From 50 to 1200+ guests accommodated effortlessly.</p>
          </div>
          <div className="p-6 rounded-2xl glass-card border border-gold-500/20 text-center">
            <Utensils className="w-10 h-10 text-gold-500 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white">In-House Catering</h3>
            <p className="text-xs text-gray-500 mt-1">Custom multi-cuisine buffet menus & live counters.</p>
          </div>
          <div className="p-6 rounded-2xl glass-card border border-gold-500/20 text-center">
            <Music className="w-10 h-10 text-gold-500 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white">Audio & Stage</h3>
            <p className="text-xs text-gray-500 mt-1">Surround DJ sound system, LED screens & stage lights.</p>
          </div>
          <div className="p-6 rounded-2xl glass-card border border-gold-500/20 text-center">
            <ShieldCheck className="w-10 h-10 text-gold-500 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white">Valet & Power</h3>
            <p className="text-xs text-gray-500 mt-1">100% 24/7 power backup with valet parking assistance.</p>
          </div>
        </div>

        {/* Packages Breakdown */}
        <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white text-center mb-12">
          Tailored <span className="gold-gradient-text">Event Packages</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {BANQUET_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-8 border border-gold-500/30 h-full flex flex-col justify-between">
                <div>
                  <div className="relative h-60 w-full rounded-2xl overflow-hidden mb-6">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {pkg.type}
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl text-gray-900 dark:text-white mb-2">
                    {pkg.title}
                  </h3>
                  <p className="text-sm text-gold-500 font-semibold mb-4">
                    Capacity: {pkg.capacity} • Starting from {formatCurrency(pkg.pricePerPlate)} / plate
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                    Package Inclusions:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 dark:text-gray-300 mb-6">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Customizable menu options available</span>
                  <a
                    href={generateWhatsAppLink(`Hello Hotel Sai Plaza! I would like to inquire about booking the ${pkg.title}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button variant="gold" size="sm">
                      Book Venue
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
