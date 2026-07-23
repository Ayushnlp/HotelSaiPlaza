"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Train, ShoppingBag, Landmark, Navigation, Clock } from "lucide-react";
import { NEARBY_ATTRACTIONS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export const AttractionsSection = () => {
  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Strategic Location Advantage
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Nearby Attractions & <span className="gold-gradient-text">Transit</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Stay at the heart of Akbarpur with instant walking access to the Railway Station and nearby cultural landmarks.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEARBY_ATTRACTIONS.map((attr, idx) => (
            <motion.div
              key={attr.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={attr.image}
                    alt={attr.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-xs text-gold-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase flex items-center gap-1">
                    <Navigation className="w-3 h-3" />
                    {attr.distance}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-gold-500 transition-colors">
                  {attr.name}
                </h3>

                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                  {attr.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gold-500 font-semibold">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {attr.duration}
                </span>
                <span className="px-2 py-0.5 rounded bg-gold-500/10 text-gold-600 dark:text-gold-400 text-[10px]">
                  {attr.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
