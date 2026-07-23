"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BedDouble,
  Wifi,
  Car,
  UtensilsCrossed,
  Sparkles,
  HeartHandshake,
  Clock,
  Train,
} from "lucide-react";
import { HOTEL_FEATURES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

const ICON_MAP: Record<string, React.ReactNode> = {
  BedDouble: <BedDouble className="w-8 h-8 text-gold-500" />,
  Wifi: <Wifi className="w-8 h-8 text-gold-500" />,
  Car: <Car className="w-8 h-8 text-gold-500" />,
  UtensilsCrossed: <UtensilsCrossed className="w-8 h-8 text-gold-500" />,
  Sparkles: <Sparkles className="w-8 h-8 text-gold-500" />,
  HeartHandshake: <HeartHandshake className="w-8 h-8 text-gold-500" />,
  Clock: <Clock className="w-8 h-8 text-gold-500" />,
  Train: <Train className="w-8 h-8 text-gold-500" />,
};

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-luxury-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            World-Class Amenities
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Designed For Your <span className="gold-gradient-text">Ultimate Comfort</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Every feature at Hotel Sai Plaza is tailored to provide an effortless, luxurious, and memorable stay experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOTEL_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all duration-300 group relative"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold-500/10 dark:bg-gold-500/20 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-black transition-colors duration-300 shadow-inner">
                {ICON_MAP[feature.icon] || <Sparkles className="w-8 h-8 text-gold-500" />}
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-3 group-hover:text-gold-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
