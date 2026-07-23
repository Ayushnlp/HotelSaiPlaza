"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { REVIEWS_DATA } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export const TestimonialSection = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-luxury-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Guest Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            What Our <span className="gold-gradient-text">Guests Say</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Read verified 5-star reviews from business travelers, couples, and wedding hosts who experienced our luxury hospitality.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS_DATA.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all relative flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gold-500/10 pointer-events-none" />

              <div>
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="text-xs text-gray-500 font-semibold ml-2">
                    {rev.source}
                  </span>
                </div>

                <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-500 flex-shrink-0">
                  <Image
                    src={rev.avatar}
                    alt={rev.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-gray-900 dark:text-white text-base flex items-center gap-1.5">
                    <span>{rev.author}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </h4>
                  <p className="text-xs text-gold-500 font-medium">
                    {rev.role} • <span className="text-gray-400">{rev.date}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
