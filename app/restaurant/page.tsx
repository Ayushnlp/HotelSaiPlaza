"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Utensils, Flame, Sparkles, ChefHat, Clock, Phone, Calendar, CheckCircle2 } from "lucide-react";
import { MENU_ITEMS, HOTEL_INFO } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency, generateWhatsAppLink } from "@/lib/utils";

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Indian", "Tandoor", "Chinese", "South Indian", "Breakfast Buffet"];

  const filteredItems = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-luxury-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Fine Dining & Gourmet Cuisine
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Sai Plaza Multi-Cuisine <span className="gold-gradient-text">Restaurant</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Experience culinary royalty with authentic North Indian thalis, live Tandoor grills, wok-tossed Indo-Chinese, and traditional South Indian breakfasts.
          </p>
        </div>

        {/* Restaurant Banner Image */}
        <div className="relative h-96 w-full rounded-3xl overflow-hidden mb-16 shadow-2xl border-2 border-gold-500/30">
          <Image
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=80"
            alt="Sai Plaza Luxury Restaurant Ambiance"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
              <span className="bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Open Daily: 7:00 AM - 11:00 PM
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                Royal Dining Ambiance
              </h2>
            </div>
            <a href={`tel:${HOTEL_INFO.phone}`}>
              <Button variant="gold" size="md" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Reserve Table Now</span>
              </Button>
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gold-500 text-black shadow-gold-glow"
                  : "bg-gray-100 dark:bg-luxury-card text-gray-700 dark:text-gray-300 hover:border-gold-500/50 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.isChefSpecial && (
                    <div className="absolute top-3 left-3 bg-gold-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-1 shadow-md">
                      <ChefHat className="w-3 h-3" />
                      Chef Special
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white group-hover:text-gold-500 transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-serif font-bold text-lg text-gold-500 ml-2">
                    {formatCurrency(item.price)}
                  </span>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 font-medium">
                  {item.category}
                </span>
                <a
                  href={generateWhatsAppLink(`Hello Hotel Sai Plaza! I would like to order/reserve: ${item.name}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-gold-500 hover:underline"
                >
                  Order on WhatsApp →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table Reservation Box */}
        <div className="p-8 sm:p-12 rounded-3xl glass-card border border-gold-500/30 text-center max-w-3xl mx-auto">
          <ChefHat className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 dark:text-white mb-3">
            Planning a Dinner Date or Family Feast?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-6">
            Reserve your table in advance for zero wait times, special birthday candle setups, and complimentary dessert.
          </p>
          <a
            href={generateWhatsAppLink("Hello! I want to reserve a table at Hotel Sai Plaza Restaurant.")}
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="gold" size="lg" className="inline-flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>Reserve Table via WhatsApp</span>
            </Button>
          </a>
        </div>

      </div>
    </div>
  );
}
