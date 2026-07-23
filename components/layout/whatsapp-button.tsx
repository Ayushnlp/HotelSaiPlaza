"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { generateWhatsAppLink } from "@/lib/utils";

export const FloatingActionButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = generateWhatsAppLink("Hello Hotel Sai Plaza! I would like to inquire about room availability and banquet booking.");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 items-end">
      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-12 h-12 rounded-full bg-luxury-black border border-gold-500/50 text-gold-400 flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-black transition-all duration-300 transform hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Direct Call Button */}
      <a
        href={`tel:${HOTEL_INFO.phone}`}
        aria-label="Call Hotel Sai Plaza"
        className="w-12 h-12 rounded-full bg-gold-500 text-black flex items-center justify-center shadow-xl hover:bg-gold-400 transition-all duration-300 transform hover:scale-110 border-2 border-white/20"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative group flex items-center justify-center"
      >
        <span className="absolute right-14 bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Instant WhatsApp Booking
        </span>
        <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xl hover:bg-emerald-600 transition-all duration-300 transform hover:scale-110 animate-bounce-subtle border-2 border-white/30">
          <MessageSquare className="w-7 h-7 fill-white stroke-emerald-500" />
        </div>
      </a>
    </div>
  );
};
