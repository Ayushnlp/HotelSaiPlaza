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
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ROOMS_DATA } from "@/lib/constants";
import { Room } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Lightbox } from "@/components/ui/lightbox";

export const RoomsSection = ({ limit }: { limit?: number }) => {
  const roomsToDisplay = limit ? ROOMS_DATA.slice(0, limit) : ROOMS_DATA;
  const [activeRoomModal, setActiveRoomModal] = useState<Room | null>(null);

  return (
    <section className="py-24 bg-gray-50 dark:bg-luxury-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <Badge variant="gold" className="mb-4">
              Accommodations
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
              Luxury Rooms & <span className="gold-gradient-text">Suites</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-3 text-base sm:text-lg max-w-xl">
              Immerse yourself in supreme comfort, gold accents, and state-of-the-art amenities.
            </p>
          </div>
          {limit && (
            <div className="mt-6 md:mt-0">
              <Link href="/rooms">
                <Button variant="outline" className="flex items-center gap-2">
                  <span>View All Rooms ({ROOMS_DATA.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsToDisplay.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card className="h-full flex flex-col group overflow-hidden border border-gold-500/20 hover:border-gold-500/60">
                {/* Room Image */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  {room.isPopular && (
                    <div className="absolute top-4 right-4 bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                      Most Popular
                    </div>
                  )}

                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 flex items-center bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gold-500/30 text-white text-xs font-medium">
                    <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400 mr-1.5" />
                    <span>{room.rating}</span>
                    <span className="text-gray-400 ml-1">({room.reviewsCount})</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white group-hover:text-gold-500 transition-colors">
                        {room.name}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                      {room.description}
                    </p>

                    {/* Room Meta Spec */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-200 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300 mb-4">
                      <div className="flex items-center space-x-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-gold-500" />
                        <span>{room.size}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Users className="w-3.5 h-3.5 text-gold-500" />
                        <span>{room.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-gold-500" />
                        <span>{room.bedType}</span>
                      </div>
                    </div>

                    {/* Amenities Icons */}
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mb-6">
                      <span className="flex items-center gap-1">
                        <Wind className="w-4 h-4 text-gold-500" /> AC
                      </span>
                      <span className="flex items-center gap-1">
                        <Wifi className="w-4 h-4 text-gold-500" /> WiFi
                      </span>
                      <span className="flex items-center gap-1">
                        <Tv className="w-4 h-4 text-gold-500" /> TV
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4 text-gold-500" /> Bath
                      </span>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-serif font-bold text-gold-500">
                          {formatCurrency(room.price)}
                        </span>
                        <span className="text-xs text-gray-400">/ night</span>
                      </div>
                      {room.originalPrice && (
                        <span className="text-xs line-through text-gray-400">
                          {formatCurrency(room.originalPrice)}
                        </span>
                      )}
                    </div>

                    <Link href={`/book?room=${encodeURIComponent(room.name)}`}>
                      <Button variant="gold" size="sm">
                        Book Room
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
