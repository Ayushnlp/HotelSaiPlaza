"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Maximize2, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbox } from "@/components/ui/lightbox";

export const GallerySection = ({ limit }: { limit?: number }) => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const categories = ["All", "Rooms", "Restaurant", "Hall", "Exterior", "Reception", "Food"];

  const filteredItems = activeTab === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const lightboxImages = displayedItems.map((item) => ({
    url: item.image,
    title: item.title,
  }));

  const openLightbox = (index: number) => {
    setActiveImageIdx(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="gold" className="mb-4">
            Visual Experience
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Our Luxury <span className="gold-gradient-text">Photo Showcase</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Explore our opulent suites, grand event spaces, fine dining restaurant, and hotel exterior near Akbarpur Railway Station.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat
                  ? "bg-gold-500 text-black shadow-gold-glow"
                  : "bg-gray-100 dark:bg-luxury-card text-gray-700 dark:text-gray-300 hover:border-gold-500/40 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative h-72 rounded-2xl overflow-hidden group cursor-pointer border border-gold-500/20 shadow-md"
              onClick={() => openLightbox(idx)}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif font-bold text-white text-lg flex items-center justify-between">
                  <span>{item.title}</span>
                  <Maximize2 className="w-5 h-5 text-gold-400 ml-2" />
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {limit && (
          <div className="mt-14 text-center">
            <Link href="/gallery">
              <Button variant="gold" size="lg" className="inline-flex items-center gap-2">
                <span>View Full Photo Gallery ({GALLERY_ITEMS.length} Photos)</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={activeImageIdx}
        onNavigate={(newIdx) => setActiveImageIdx(newIdx)}
      />
    </section>
  );
};
