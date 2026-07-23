"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BedDouble,
  Maximize2,
  Users,
  Wifi,
  Tv,
  Wind,
  Bath,
  Star,
  CheckCircle2,
  Calendar,
  Coffee,
  Refrigerator,
} from "lucide-react";
import { ROOMS_DATA, HOTEL_INFO } from "@/lib/constants";
import { RoomCategory, Room } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default function RoomsPage() {
  const [activeCategory, setActiveCategory] = useState<RoomCategory>("All");

  const categories: RoomCategory[] = ["All", "Deluxe", "Executive", "Suite"];

  const filteredRooms = activeCategory === "All"
    ? ROOMS_DATA
    : ROOMS_DATA.filter((r) => r.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-gray-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-4">
            Luxury Accommodations
          </Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Our Rooms & <span className="gold-gradient-text">Executive Suites</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Choose from our meticulously crafted rooms featuring plush bedding, gold accents, climate control, and high-speed Wi-Fi near Akbarpur Railway Station.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center space-x-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gold-500 text-black shadow-gold-glow"
                  : "bg-white dark:bg-luxury-card text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-gold-500/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Room List Grid */}
        <div className="space-y-12">
          {filteredRooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 overflow-hidden border border-gold-500/30">
                {/* Image */}
                <div className="lg:col-span-5 relative h-72 lg:h-full rounded-2xl overflow-hidden min-h-[300px]">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  {room.isPopular && (
                    <div className="absolute top-4 right-4 bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <div>
                        <span className="text-xs text-gold-500 font-bold uppercase tracking-widest block mb-1">
                          {room.category} Accommodation
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 dark:text-white">
                          {room.name}
                        </h2>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-serif font-bold text-gold-500">
                          {formatCurrency(room.price)}
                        </span>
                        <span className="text-xs text-gray-400 block">/ night + taxes</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Room Meta Spec */}
                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200 dark:border-gray-800 text-xs text-gray-700 dark:text-gray-300 mb-6">
                      <div className="flex items-center space-x-2">
                        <Maximize2 className="w-4 h-4 text-gold-500" />
                        <span><strong>Size:</strong> {room.size}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gold-500" />
                        <span><strong>Capacity:</strong> {room.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <BedDouble className="w-4 h-4 text-gold-500" />
                        <span><strong>Bed:</strong> {room.bedType}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                      Room Highlights & Inclusions:
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-gray-700 dark:text-gray-300 mb-6">
                      {room.features.map((feat, i) => (
                        <div key={i} className="flex items-center space-x-1.5">
                          <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center space-x-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Available For Instant Booking</span>
                    </div>

                    <Link href={`/book?room=${encodeURIComponent(room.name)}`}>
                      <Button variant="gold" size="md" className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Book {room.name}</span>
                      </Button>
                    </Link>
                  </div>

                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
