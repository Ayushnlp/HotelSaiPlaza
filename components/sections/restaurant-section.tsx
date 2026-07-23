"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Utensils, Flame, Sparkles, ChefHat, ArrowRight } from "lucide-react";
import { MENU_ITEMS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export const RestaurantSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Indian", "Tandoor", "Chinese", "South Indian", "Breakfast Buffet"];

  const filteredItems = activeCategory === "All"
    ? MENU_ITEMS.slice(0, 6)
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Gourmet Multi-Cuisine Dining
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Culinary Excellence <span className="gold-gradient-text">& Royal Flavors</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Savor an exquisite blend of authentic Indian delicacies, aromatic tandoor treats, Chinese, and traditional South Indian fare prepared by top chefs.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gold-500 text-black shadow-gold-glow"
                  : "bg-gray-100 dark:bg-luxury-card text-gray-700 dark:text-gray-300 hover:border-gold-500/50 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-2xl glass-card border border-gold-500/20 hover:border-gold-500/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.isChefSpecial && (
                    <div className="absolute top-3 left-3 bg-gold-500 text-black text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md">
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

                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between text-xs text-gray-500">
                <span className="px-2.5 py-0.5 rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 font-medium">
                  {item.category}
                </span>
                {item.isVegetarian && (
                  <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    100% Pure Veg Available
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-14 text-center">
          <Link href="/restaurant">
            <Button variant="gold" size="lg" className="inline-flex items-center gap-2">
              <span>View Full Dining Menu & Reserve Table</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
};
