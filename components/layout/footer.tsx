"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Crown, MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, MessageSquare, CheckCircle2 } from "lucide-react";
import { HOTEL_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-luxury-black text-gray-300 border-t border-gold-500/20 pt-16 pb-10 relative overflow-hidden">
      {/* Decorative Gold Glow Background Blob */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-gray-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-black font-bold">
                <Crown className="w-6 h-6" />
              </div>
              <span className="font-serif text-2xl font-bold text-gold-500">
                {HOTEL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Experience world-class hospitality, luxury stay, gourmet multi-cuisine dining, and magnificent wedding banquets right near Akbarpur Railway Station.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${HOTEL_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-5 border-l-2 border-gold-500 pl-3">
              Quick Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Home
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Luxury Rooms & Suites
                </Link>
              </li>
              <li>
                <Link href="/restaurant" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Multi-Cuisine Restaurant
                </Link>
              </li>
              <li>
                <Link href="/banquet-hall" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Grand Banquet Hall
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> About Our Heritage
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors flex items-center">
                  <span className="text-gold-500 mr-2">›</span> Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-5 border-l-2 border-gold-500 pl-3">
              Contact & Location
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0 mt-0.5" />
                <span>{HOTEL_INFO.location}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-gold-400 transition-colors">
                  {HOTEL_INFO.phone}
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-gold-400 transition-colors">
                  {HOTEL_INFO.email}
                </a>
              </li>
              <li className="flex items-center">
                <Clock className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" />
                <span>{HOTEL_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-5 border-l-2 border-gold-500 pl-3">
              Exclusive Offers
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to receive special room discounts, banquet packages & seasonal culinary offers.
            </p>
            {subscribed ? (
              <div className="flex items-center text-gold-400 bg-gold-500/10 p-3 rounded-lg border border-gold-500/30 text-sm">
                <CheckCircle2 className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>Thank you for subscribing to Hotel Sai Plaza!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-gray-900 border border-gray-800 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-1.5 top-1.5 bottom-1.5 w-9 h-9 rounded-full bg-gold-500 text-black flex items-center justify-center hover:bg-gold-400 transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {HOTEL_INFO.name}. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-gold-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
