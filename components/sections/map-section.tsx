"use client";

import React from "react";
import { MapPin, Phone, Mail, Clock, Train, Navigation } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export const MapSection = () => {
  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Contact & Directions Details */}
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="gold">Find Us Easily</Badge>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Located Near <br />
              <span className="gold-gradient-text">Akbarpur Railway Station</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              Arriving by train or road? Hotel Sai Plaza is situated just 200 meters from Akbarpur Railway Station, making it the most convenient stay in Ambedkar Nagar.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20">
                <MapPin className="w-6 h-6 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-gray-900 dark:text-white text-sm">Full Address</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{HOTEL_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20">
                <Train className="w-6 h-6 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-gray-900 dark:text-white text-sm">Railway Station Transit</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">2 Mins Walking Distance (200 Meters)</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-gray-50 dark:bg-luxury-card border border-gold-500/20">
                <Phone className="w-6 h-6 text-gold-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-gray-900 dark:text-white text-sm">Phone Helpline</h4>
                  <p className="text-xs text-gold-500 font-semibold mt-0.5">{HOTEL_INFO.phone}</p>
                </div>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=Hotel+Sai+Plaza+Akbarpur+Railway+Station`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gold-500 text-black font-semibold text-sm shadow-md hover:bg-gold-400 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions on Google Maps</span>
            </a>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 h-[450px] rounded-3xl overflow-hidden border-2 border-gold-500/30 shadow-2xl relative">
            <iframe
              src={HOTEL_INFO.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Sai Plaza Location Map"
              className="w-full h-full filter contrast-105"
            />
          </div>

        </div>

      </div>
    </section>
  );
};
